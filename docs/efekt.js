/**
 * Ekran efektleri: düğme dalgası, kare kıvılcımları, fareyi izleyen ışık. Comet'in diliyle: kareler ve tek sıcak renk.
 * "Açılış ekranı ve hareketler" kapalıysa (html.sakin) hiçbiri çalışmaz.
 */
window.Efekt = (() => {
  const calm = () => document.documentElement.classList.contains('sakin');
  const layer = document.createElement('canvas');
  layer.className = 'kivilcim';
  layer.setAttribute('aria-hidden', 'true');
  const pen = layer.getContext('2d');
  let sparks = [];
  let running = false;
  const fit = () => {
    const scale = Math.min(devicePixelRatio || 1, 2);
    layer.width = innerWidth * scale;
    layer.height = innerHeight * scale;
    pen.setTransform(scale, 0, 0, scale, 0, 0);
  };
  const frame = (now) => {
    pen.clearRect(0, 0, innerWidth, innerHeight);
    sparks = sparks.filter((one) => now - one.born < one.life);
    for (const one of sparks) {
      const t = (now - one.born) / one.life;
      const x = one.x + one.vx * t * one.life * 0.06;
      const y = one.y + one.vy * t * one.life * 0.06 + 40 * t * t * one.fall;
      pen.globalAlpha = (1 - t) ** 1.4;
      pen.fillStyle = one.color;
      const size = one.size * (1 - t * 0.5);
      pen.fillRect(x - size / 2, y - size / 2, size, size);
    }
    pen.globalAlpha = 1;
    if (sparks.length) requestAnimationFrame(frame);
    else running = false;
  };
  /** Bir noktadan kare kıvılcımları saçar. */
  function burst(x, y, { count = 26, spread = 1, colors = ['#ff7a2e', '#ffb27a', '#ffffff'], fall = 1 } = {}) {
    if (calm()) return;
    if (!layer.isConnected) {
      document.body.append(layer);
      fit();
    }
    const now = performance.now();
    for (let n = 0; n < count; n += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.6 + Math.random() * 2.2) * spread;
      sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 0.8, born: now, life: 500 + Math.random() * 600, size: 3 + Math.random() * 5, color: colors[n % colors.length], fall });
    }
    if (!running) {
      running = true;
      requestAnimationFrame(frame);
    }
  }
  /** Bir öğenin ortasından saçar. */
  const from = (node, options) => {
    const box = node?.getBoundingClientRect();
    if (box?.width) burst(box.left + box.width / 2, box.top + box.height / 2, options);
  };
  addEventListener('resize', () => layer.isConnected && fit());

  // Düğmeye basınca bastığın yerden halka yayılır.
  addEventListener('pointerdown', (event) => {
    const node = event.target.closest('.ana, .dugme, nav button, .fikir__is, .karsila li button, .yan__yeni, .secenek button');
    if (!node || calm() || node.disabled) return;
    const box = node.getBoundingClientRect();
    const wave = document.createElement('i');
    wave.className = 'dalga';
    const size = Math.max(box.width, box.height) * 2.2;
    Object.assign(wave.style, { width: `${size}px`, height: `${size}px`, left: `${event.clientX - box.left - size / 2}px`, top: `${event.clientY - box.top - size / 2}px` });
    node.append(wave);
    setTimeout(() => wave.remove(), 650);
  }, { passive: true });

  // Fareyi izleyen yumuşak ışık: zemindeki kare ızgarayı aydınlatır.
  let raf = 0;
  addEventListener('pointermove', (event) => {
    if (raf || calm()) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      document.documentElement.style.setProperty('--fx', `${event.clientX}px`);
      document.documentElement.style.setProperty('--fy', `${event.clientY}px`);
    });
  }, { passive: true });

  return { burst, from };
})();

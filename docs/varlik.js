/**
 * Comet'in bedeni: karelerden oluşan bir kuyruklu yıldız. Çekirdek bir küre gibi ışıklanır, gözleri bakar,
 * ağzı gerçek ses düzeyiyle oynar, arkasından yanan kareler saçılır. Her kare durumdan ve zamandan hesaplanır.
 */
(() => {
  const seed = (n) => {
    const v = Math.sin(n * 127.1) * 43758.5453;
    return v - Math.floor(v);
  };
  const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
  const part = (t, from, to) => ease((t - from) / (to - from));

  // gez: gövdenin gezinmesi · hiz: zamanın akışı · isi: kuyruğun sıcaklığı · kuyruk: uzunluk · goz: açıklık · kas: iç uç eğimi · halka: yörünge kareleri
  const STATES = {
    bekle: { gez: 1, hiz: 1, isi: 0.75, kuyruk: 1, goz: 1, kas: 0.15, halka: 0.25, yarik: 0 },
    dinle: { gez: 0.35, hiz: 0.9, isi: 0.6, kuyruk: 0.7, goz: 1.3, kas: -0.1, halka: 0.9, yarik: 0 },
    dusun: { gez: 0.7, hiz: 2.3, isi: 0.9, kuyruk: 0.8, goz: 0.62, kas: 0.3, halka: 1, yarik: 0 },
    calis: { gez: 1.5, hiz: 3.1, isi: 1.35, kuyruk: 1.6, goz: 0.75, kas: 0.5, halka: 0.5, yarik: 0 },
    konus: { gez: 0.8, hiz: 1.3, isi: 1, kuyruk: 1, goz: 1, kas: 0.05, halka: 0.35, yarik: 0 },
    sor: { gez: 0.25, hiz: 0.7, isi: 0.6, kuyruk: 0.6, goz: 1.25, kas: -0.25, halka: 0.5, yarik: 0 },
    bitti: { gez: 2, hiz: 2, isi: 1.3, kuyruk: 1.4, goz: 0.9, kas: -0.2, halka: 0.8, yarik: 0 },
    hata: { gez: 0.3, hiz: 4, isi: 0.35, kuyruk: 0.4, goz: 0.55, kas: 0.8, halka: 0.1, yarik: 1 },
  };
  const calm = () => localStorage.getItem('comet.sakin') === '1';

  class Body {
    constructor(cols, rows) {
      Object.assign(this, { cols, rows, name: 'bekle', pose: { ...STATES.bekle }, t: 0, phase: 0, mouth: 0, level: 0, look: [0, 0], at: [0, 0], blink: 3, tilt: 0 });
      this.light = new Float32Array(cols * rows);
      this.heat = new Float32Array(cols * rows);
      this.sparks = [];
    }

    step(dt) {
      this.t += dt;
      const { pose } = this;
      for (const key in pose) pose[key] += (STATES[this.name][key] - pose[key]) * Math.min(1, dt * 5);
      this.phase += dt * pose.hiz;
      this.mouth += (this.level - this.mouth) * Math.min(1, dt * 22);
      this.blink -= dt;
      if (this.blink < -0.14) this.blink = 2 + Math.random() * 3.6;
      const size = Math.min(this.cols, this.rows);
      const wide = Math.max(0, (this.cols - size) / 2);
      // Gövde yavaş bir sekiz çizer; çalışırken daha geniş gezer, bakılan yere hafif yaklaşır.
      const goal = [
        Math.sin(this.phase * 0.42) * (size * 0.05 + wide * 0.35) * pose.gez + this.look[0] * size * 0.025,
        Math.sin(this.phase * 0.84 + 0.6) * size * 0.04 * pose.gez + this.look[1] * size * 0.02 + (this.name === 'bitti' ? -Math.abs(Math.sin(this.t * 6)) * size * 0.05 : 0),
      ];
      const before = this.at[0];
      for (const axis of [0, 1]) this.at[axis] += (goal[axis] - this.at[axis]) * Math.min(1, dt * 3);
      this.tilt += ((this.at[0] - before) / Math.max(dt, 0.001) * 0.012 - this.tilt) * Math.min(1, dt * 4);
      this.#tail(dt, size);
      this.#draw(size);
    }

    #tail(dt, size) {
      const { pose } = this;
      const radius = size * 0.27;
      const cx = this.cols * 0.46 + this.at[0];
      const cy = this.rows * 0.56 + this.at[1];
      let count = dt * 330 * pose.isi * (size / 60) ** 1.4;
      while (count > 0) {
        if (count < 1 && Math.random() > count) break;
        count -= 1;
        // Kuyruk çekirdeğin sağ üst sırtından doğar ve geriye akar.
        const side = -0.74 + (Math.random() + Math.random() - 1) * 1.35;
        this.sparks.push({ x: cx + Math.cos(side) * radius * 0.9, y: cy + Math.sin(side) * radius * 0.9, vx: size * (0.22 + Math.random() * 0.5) * pose.kuyruk, vy: -size * (0.2 + Math.random() * 0.4) * pose.kuyruk, life: 1, fade: 0.8 + Math.random() * 1.2, hot: Math.random() });
      }
      for (const one of this.sparks) {
        one.x += one.vx * dt;
        one.y += one.vy * dt + Math.sin(this.t * 9 + one.hot * 20) * 0.12;
        one.life -= dt * one.fade;
      }
      this.sparks = this.sparks.filter((one) => one.life > 0).slice(-900);
    }

    #draw(size) {
      const { cols, rows, light, heat, pose, t } = this;
      light.fill(0);
      heat.fill(0);
      const put = (x, y, value, warm) => {
        const col = Math.round(x);
        const row = Math.round(y);
        if (col < 0 || row < 0 || col >= cols || row >= rows) return;
        const at = row * cols + col;
        if (value > light[at]) {
          light[at] = value;
          heat[at] = warm;
        }
      };
      for (const one of this.sparks) {
        const value = Math.min(1, one.life ** 1.2 * (0.6 + one.hot * 0.6));
        put(one.x, one.y, value, 1 - one.life * 0.35);
        if (one.life > 0.5) {
          put(one.x + 1, one.y, value * 0.8, 1);
          put(one.x, one.y + 1, value * 0.65, 1);
        }
      }
      const cx = cols * 0.46 + this.at[0];
      const cy = rows * 0.56 + this.at[1];
      const radius = size * (0.27 + 0.004 * Math.sin(t * 1.8) + this.mouth * 0.008);
      const pull = Math.ceil(radius * 2);
      for (let dy = -pull; dy <= pull; dy += 1) {
        for (let dx = -pull; dx <= pull; dx += 1) {
          const x = Math.round(cx) + dx;
          const y = Math.round(cy) + dy;
          if (x < 0 || y < 0 || x >= cols || y >= rows) continue;
          let nx = (x - cx) / radius;
          let ny = (y - cy) / radius;
          // Sırt tarafı kuyruğa doğru uzar.
          const back = nx * 0.71 - ny * 0.71;
          if (back > 0) {
            nx -= back * 0.71 * 0.22 * pose.kuyruk;
            ny += back * 0.71 * 0.22 * pose.kuyruk;
          }
          const far = nx * nx + ny * ny;
          const grain = seed(x * 3.1 + y * 17.7 + Math.floor(this.phase * 4 + seed(x + y * 31) * 9));
          if (far >= 1) {
            const glow = Math.max(0, 1.32 - Math.sqrt(far)) * (0.5 + 0.5 * Math.max(0, back));
            if (glow > 0 && grain > 0.45) put(x, y, glow * 0.75 * pose.isi, 0.9);
            continue;
          }
          const nz = Math.sqrt(1 - far);
          const front = Math.max(0, -nx * 0.5 - ny * 0.42 + nz * 0.62);
          const crater = Math.sin(nx * 7 + this.phase * 0.5) * Math.sin(ny * 8 - nx * 3) > 0.62 ? 0.62 : 1;
          const rim = Math.max(0, back) ** 2 * (1 - nz) * 1.9 * pose.isi;
          const at = y * cols + x;
          light[at] = Math.min(1, (0.05 + 0.34 * front ** 1.7) * crater + rim * 1.15 + grain * 0.06);
          heat[at] = Math.min(1, rim * 1.5);
        }
      }
      this.#face(cx, cy, radius);
      // Yörüngedeki kareler: düşünürken ve dinlerken hızlanır.
      for (let at = 0; at < 14; at += 1) {
        const angle = (at / 14) * Math.PI * 2 + this.phase * 0.9;
        const deep = Math.sin(angle);
        const x = cx + Math.cos(angle) * radius * 1.62;
        const y = cy + deep * radius * 0.42 + Math.cos(angle) * radius * 0.34;
        if (deep > -0.25 || Math.hypot((x - cx) / radius, (y - cy) / radius) > 1) put(x, y, pose.halka * (0.45 + 0.55 * (deep * 0.5 + 0.5)), 0);
      }
    }

    #face(cx, cy, radius) {
      const { cols, rows, light, heat, pose } = this;
      const set = (x, y, value) => {
        const col = Math.round(x);
        const row = Math.round(y);
        if (col < 0 || row < 0 || col >= cols || row >= rows) return;
        light[row * cols + col] = value;
        heat[row * cols + col] = 0;
      };
      const shift = [this.look[0] * radius * 0.16 + Math.sin(this.phase * 0.7) * radius * 0.04 - radius * 0.06, this.look[1] * radius * 0.12 + radius * 0.04];
      const open = this.blink < 0 ? 0.12 : pose.goz;
      // Gözler: içe doğru inen ince ışık yarıkları.
      const wide = radius * 0.27;
      const tall = Math.max(0.55, radius * 0.085 * open);
      for (const side of [-1, 1]) {
        const ex = cx + shift[0] + side * radius * 0.4;
        const ey = cy + shift[1] - radius * 0.08;
        for (let dx = -Math.ceil(wide) - 1; dx <= Math.ceil(wide) + 1; dx += 1) {
          const inner = -dx * side;
          const drop = inner * (0.2 + pose.kas * 0.42);
          const taper = Math.sqrt(Math.max(0, 1 - (dx / wide) ** 2));
          for (let dy = -Math.ceil(radius * 0.36); dy <= Math.ceil(radius * 0.36); dy += 1) {
            const off = Math.abs(dy - drop);
            if (Math.abs(dx) <= wide && off <= tall * (0.55 + 0.75 * taper)) set(ex + dx, ey + dy, 1);
            else if (Math.abs(dx) <= wide + 1 && off <= tall + radius * 0.1) set(ex + dx, ey + dy, 0.02);
          }
        }
      }
      // Ağız: sesin düzeyine göre açılan kare çubuklar.
      const bars = Math.max(5, Math.round(radius * 0.7));
      for (let at = 0; at < bars; at += 1) {
        // Konuşurken her ikinci sütun boş kalır: ağız bir ses çubuğu gibi okunur.
        if (this.mouth > 0.04 && at % 2) continue;
        const from = at - (bars - 1) / 2;
        const wave = 0.45 + 0.55 * Math.abs(Math.sin(this.t * 13 + at * 1.35)) * (1 - Math.abs(from) / bars);
        const height = this.mouth * radius * 0.34 * wave;
        const x = cx + shift[0] + from;
        const y = cy + shift[1] + radius * 0.46;
        for (let dy = -Math.ceil(height) - 1; dy <= Math.ceil(height) + 1; dy += 1) {
          if (Math.abs(dy) <= height || dy === 0) set(x, y + dy, this.mouth > 0.04 ? 0.95 : Math.abs(from) < bars * 0.28 ? 0.55 : 0.1);
          else if (this.mouth > 0.04) set(x, y + dy, 0.03);
        }
      }
    }

    /** Işığı karelere çevirir. white: çekirdek, warm: yanan kuyruk. */
    paint(pen, x, y, cell, alpha = 1) {
      const { cols, rows, light, heat, pose, t } = this;
      for (let row = 0; row < rows; row += 1) {
        const slip = pose.yarik > 0.05 && seed(row * 7 + Math.floor(t * 14)) > 0.8 ? (seed(row + Math.floor(t * 14)) - 0.5) * 12 * pose.yarik * cell : 0;
        for (let col = 0; col < cols; col += 1) {
          const value = light[row * cols + col];
          if (value < 0.045) continue;
          const warm = heat[row * cols + col];
          const side = cell * (0.5 + 0.38 * Math.min(1, value * 1.3));
          const pad = (cell - side) / 2;
          // Sıcak kareler akkordan kora döner; çekirdek buz beyazıdır.
          const hot = Math.min(1, value * 1.15);
          const red = 255;
          const green = Math.round(255 - warm * (255 - (48 + 172 * hot ** 1.8)));
          const blue = Math.round(255 - warm * (255 - (8 + 160 * hot ** 4)));
          pen.globalAlpha = Math.min(1, 0.12 + value * 0.95) * alpha;
          pen.fillStyle = `rgb(${red} ${green} ${blue})`;
          pen.fillRect(x + col * cell + pad + slip, y + row * cell + pad, side, side);
        }
      }
      pen.globalAlpha = 1;
    }
  }

  /** Bir kutuya yerleşen canlı Comet. cells: kısa kenardaki kare sayısı. */
  function make(host, { cells = 64 } = {}) {
    const canvas = host.appendChild(document.createElement('canvas'));
    canvas.setAttribute('aria-hidden', 'true');
    const pen = canvas.getContext('2d');
    let body = new Body(cells, cells);
    let cell = 8;
    const fit = () => {
      const { width, height } = host.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      pen.setTransform(scale, 0, 0, scale, 0, 0);
      cell = Math.min(width, height) / cells;
      const next = new Body(Math.floor(width / cell), Math.floor(height / cell));
      next.name = body.name;
      next.pose = body.pose;
      next.level = body.level;
      next.look = body.look;
      body = next;
    };
    new ResizeObserver(fit).observe(host);
    fit();
    let last = performance.now();
    (function frame(now) {
      requestAnimationFrame(frame);
      const gap = now - last;
      if (gap < (calm() ? 400 : 30) || document.hidden || !canvas.offsetParent) return;
      last = now;
      body.step(Math.min(0.07, gap / 1000));
      pen.clearRect(0, 0, canvas.width, canvas.height);
      body.paint(pen, 0, 0, cell);
    })(last);
    addEventListener('pointermove', (event) => {
      const box = canvas.getBoundingClientRect();
      if (!box.width) return;
      const x = event.clientX - box.left - box.width * 0.46;
      const y = event.clientY - box.top - box.height * 0.56;
      const far = Math.max(1, Math.hypot(x, y));
      const pull = Math.min(1, far / 220);
      body.look = [(x / far) * pull, (y / far) * pull];
    }, { passive: true });
    let back;
    return {
      node: canvas,
      get state() {
        return body.name;
      },
      set(name, hold = 0, then = 'bekle') {
        clearTimeout(back);
        body.name = name;
        if (hold) back = setTimeout(() => (body.name = then), hold);
      },
      /** 0-1 arası ses düzeyi: ağız buna göre oynar. */
      talk(level) {
        body.level = level;
      },
    };
  }

  /* ---------- Ses efektleri: dosya yok, hepsi burada üretilir ---------- */
  let audio = null;
  const soundOn = () => localStorage.getItem('comet.efekt') !== '0';
  const context = () => (audio ??= new (window.AudioContext || window.webkitAudioContext)());
  function tone({ from, to = from, at = 0, time = 0.2, gain = 0.1, type = 'sine', filter = 0 }) {
    const ctx = context();
    const start = ctx.currentTime + at;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(from, start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(1, to), start + time);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + Math.min(0.03, time / 4));
    amp.gain.exponentialRampToValueAtTime(0.0001, start + time);
    let out = osc.connect(amp);
    if (filter) {
      const low = ctx.createBiquadFilter();
      low.type = 'lowpass';
      low.frequency.value = filter;
      out = out.connect(low);
    }
    out.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + time + 0.05);
  }
  function hiss({ at = 0, time = 1, gain = 0.1, from = 200, to = 6000, q = 1.2 }) {
    const ctx = context();
    const start = ctx.currentTime + at;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * time, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let n = 0; n < data.length; n += 1) data[n] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.Q.value = q;
    band.frequency.setValueAtTime(from, start);
    band.frequency.exponentialRampToValueAtTime(to, start + time);
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + time * 0.82);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + time);
    source.connect(band).connect(amp).connect(ctx.destination);
    source.start(start);
  }
  const SOUNDS = {
    // Rakamlar tıkırdar, gerilim yükselir, çekirdek çarpar, uzun bir uğultu kalır.
    acilis() {
      for (let n = 0; n < 16; n += 1) tone({ from: 1500 + seed(n) * 1900, at: 0.03 + n * 0.055, time: 0.03, gain: 0.018, type: 'square' });
      hiss({ time: 1.05, gain: 0.16, from: 160, to: 7000 });
      tone({ from: 42, to: 130, time: 1.05, gain: 0.2, type: 'sawtooth', filter: 420 });
      tone({ from: 150, to: 34, at: 1.02, time: 1.5, gain: 0.62 });
      tone({ from: 68, to: 33, at: 1.02, time: 1.9, gain: 0.3, type: 'triangle' });
      hiss({ at: 1.0, time: 0.6, gain: 0.1, from: 3200, to: 240, q: 0.6 });
      for (const [n, hz] of [146.8, 220, 293.7, 440].entries()) tone({ from: hz, to: hz * 1.002, at: 1.06 + n * 0.05, time: 1.9, gain: 0.045, type: 'triangle' });
    },
    gonder: () => tone({ from: 520, to: 980, time: 0.1, gain: 0.05, type: 'triangle' }),
    adim: () => tone({ from: 1250, to: 900, time: 0.04, gain: 0.022, type: 'square', filter: 2600 }),
    gec: () => tone({ from: 310, to: 420, time: 0.07, gain: 0.03, type: 'triangle' }),
    ac: () => tone({ from: 460, to: 700, time: 0.08, gain: 0.03, type: 'triangle' }),
    kapa: () => tone({ from: 620, to: 380, time: 0.09, gain: 0.028, type: 'triangle' }),
    sec: () => tone({ from: 880, time: 0.045, gain: 0.028, type: 'triangle' }),
    harf: () => tone({ from: 1900 + Math.random() * 500, time: 0.012, gain: 0.005, type: 'square' }),
    ekle() {
      tone({ from: 660, time: 0.07, gain: 0.04, type: 'triangle' });
      tone({ from: 990, at: 0.06, time: 0.1, gain: 0.04, type: 'triangle' });
    },
    dinle() {
      tone({ from: 440, time: 0.09, gain: 0.04 });
      tone({ from: 660, at: 0.08, time: 0.14, gain: 0.04 });
    },
    sil: () => hiss({ time: 0.16, gain: 0.05, from: 2400, to: 300, q: 0.7 }),
    bitti() {
      tone({ from: 587, time: 0.14, gain: 0.05, type: 'triangle' });
      tone({ from: 880, at: 0.09, time: 0.28, gain: 0.05, type: 'triangle' });
    },
    sor() {
      tone({ from: 740, time: 0.12, gain: 0.06, type: 'triangle' });
      tone({ from: 740, at: 0.18, time: 0.16, gain: 0.06, type: 'triangle' });
    },
    hata: () => tone({ from: 190, to: 95, time: 0.34, gain: 0.12, type: 'sawtooth', filter: 700 }),
  };
  function sound(name) {
    if (!soundOn()) return;
    try {
      if (context().state === 'suspended') context().resume().catch(() => {});
      if (context().state === 'running' || name !== 'acilis') SOUNDS[name]();
    } catch {
      /* ses çıkışı yoksa program sessiz sürer */
    }
  }

  /** Harfler 0 ve 1'den çözülür. */
  function decode(node, text, time = 700) {
    const start = performance.now();
    (function step(now) {
      const t = Math.max(0, (now - start) / time);
      node.textContent = t >= 1 ? text : [...text].map((letter, at) => (letter === ' ' || t * text.length > at + 0.6 ? letter : t * text.length * 2.4 > at ? (Math.random() > 0.5 ? '1' : '0') : ' ')).join('');
      if (t < 1) requestAnimationFrame(step);
    })(start);
  }

  /** Açılış: 0 ve 1'lerden bir duvar çekirdeğe çöker, çarpma anında Comet doğar, sonra yerine uçar. İki buçuk saniye. */
  function intro({ root, target }) {
    if (calm()) {
      root.remove();
      return Promise.resolve();
    }
    const canvas = root.querySelector('canvas');
    const pen = canvas.getContext('2d');
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    const [w, h] = [innerWidth, innerHeight];
    canvas.width = w * scale;
    canvas.height = h * scale;
    pen.scale(scale, scale);
    const cell = Math.max(7, Math.min(w, h * 1.2) / 92);
    const body = new Body(Math.ceil(w / cell), Math.ceil((h * 0.78) / cell));
    body.name = 'calis';
    for (let n = 0; n < 24; n += 1) body.step(0.04);
    const [cx, cy] = [w * 0.48, h * 0.42];
    const bits = Array.from({ length: Math.min(2400, Math.round((w * h) / 520)) }, (_one, n) => ({ x: seed(n) * w, y: seed(n + 0.5) * h, v: seed(n * 1.7) > 0.5 ? '1' : '0', d: seed(n * 2.3) * 0.28, s: 13 + seed(n * 3.1) * 12, spin: (seed(n * 4.7) - 0.5) * 3.4 }));
    const title = root.querySelector('h1');
    const line = root.querySelector('p');
    return new Promise((done) => {
      let start = 0;
      let [before, hit, leave] = [0, false, 0];
      const skip = () => (leave ||= Math.max(0.01, before - start / 1000));
      root.addEventListener('pointerdown', skip);
      addEventListener('keydown', skip, { once: true });
      requestAnimationFrame(function frame(now) {
        if (!start) {
          start = now;
          sound('acilis');
        }
        const t = (now - start) / 1000;
        body.step(Math.min(0.06, t - before || 0.016));
        before = t;
        pen.globalAlpha = 1;
        pen.clearRect(0, 0, w, h);
        if (t > 2.35) leave ||= t;
        const out = leave ? part(t, leave, leave + 0.5) : 0;
        root.style.setProperty('--git', String(out));
        if (t < 1.1) {
          pen.fillStyle = '#fff';
          for (const bit of bits) {
            // Önce titreşen duvar, sonra spiral çizerek merkeze düşüş
            const fall = part(t, 0.22 + bit.d, 1.02) ** 1.6;
            const angle = fall * bit.spin;
            const dx = (bit.x - cx) * (1 - fall);
            const dy = (bit.y - cy) * (1 - fall);
            pen.globalAlpha = Math.min(1, t * 7) * (0.3 + seed(bit.x * 1.3) * 0.5 + 0.7 * fall) * (seed(bit.x + Math.floor(t * 16)) > 0.22 ? 1 : 0.3);
            pen.font = `600 ${bit.s * (1 - fall * 0.5)}px "Cascadia Mono", Consolas, monospace`;
            pen.fillText(seed(bit.y + Math.floor(t * 9)) > 0.85 ? '1' : bit.v, cx + dx * Math.cos(angle) - dy * Math.sin(angle), cy + dx * Math.sin(angle) + dy * Math.cos(angle));
          }
        }
        if (t > 1 || leave) {
          if (!hit) {
            hit = true;
            root.classList.add('dogdu');
            decode(title, 'COMET', 520);
            setTimeout(() => decode(line, 'Kişisel bilgisayar ajanınız', 620), 160);
          }
          const spot = target.getBoundingClientRect();
          const born = part(t, 1, 1.22);
          const small = spot.height / (body.rows * cell);
          const size = (0.55 + 0.45 * born) * (1 + (small - 1) * out);
          const x = (cx - (body.cols * 0.46 + body.at[0]) * cell * size) * (1 - out) + (spot.left + spot.width * 0.5 - body.cols * cell * 0.48 * size) * out;
          const y = (cy - (body.rows * 0.56 + body.at[1]) * cell * size) * (1 - out) + spot.top * out;
          body.paint(pen, x, y, cell * size, leave ? 1 - part(t, leave + 0.32, leave + 0.5) : 1);
          // Çarpma dalgası karelerden oluşur.
          const wave = (t - 1) / 0.75;
          if (wave < 1 && !leave) {
            pen.fillStyle = '#ffb27a';
            for (let n = 0; n < 150; n += 1) {
              const angle = (n / 150) * Math.PI * 2;
              const reach = wave ** 0.55 * Math.max(w, h) * (0.62 + seed(n) * 0.14);
              pen.globalAlpha = (1 - wave) ** 1.6;
              pen.fillRect(cx + Math.cos(angle) * reach, cy + Math.sin(angle) * reach, cell * 0.8, cell * 0.8);
            }
            pen.globalAlpha = Math.max(0, 0.75 - wave * 5);
            pen.fillStyle = '#fff';
            pen.fillRect(0, 0, w, h);
          }
        }
        if (out < 1) return requestAnimationFrame(frame);
        root.remove();
        return done();
      });
    });
  }
  window.Comet = { Body, make, intro, decode, sound, STATES };
})();

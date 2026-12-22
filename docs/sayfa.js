// Sayfa başka bir sitenin içine gizlice gömülemez.
if (top !== self) document.documentElement.replaceChildren();
// Sayfadaki Comet, programdakiyle aynı çizimdir.
const comet = window.Comet.make(document.getElementById('comet'), { cells: innerWidth < 860 ? 54 : 74 });
const ISLER = [
  ['Ses kaçta?', 'ses yüzde kaç', 'Sistem sesi şu an yüzde 85.'],
  ['En büyük dosyalar', 'masaüstümde en büyük üç dosya hangisi', 'En büyüğü 1,44 MB’lık bir web sayfası. İstersen üçünün de ne işe yaradığına bakarım.'],
  ['Küçük bir oyun', 'oynanabilir bir yılan oyunu yap', 'Oyun hazır. Ok tuşlarıyla oynanıyor, P ile duruyor.'],
  ['Silmeden önce sor', 'şu dosyayı sil', 'Bu dosyayı siler. Yapılsın mı? Hayır dersen dosya yerinde kalır.'],
];
const tabs = document.getElementById('sekme');
const panel = document.getElementById('is');
const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text, className: cls || '' });
function show(at) {
  const [, ask, end] = ISLER[at];
  [...tabs.children].forEach((node, n) => { node.setAttribute('aria-selected', n === at); node.tabIndex = n === at ? 0 : -1; });
  panel.replaceChildren(el('p', ask, 'soz'), el('p', end, 'yanit'));
  comet.set('calis', 1400);
}
ISLER.forEach(([name], at) => {
  const node = el('button', name);
  node.setAttribute('role', 'tab');
  node.onclick = () => show(at);
  tabs.append(node);
});
tabs.addEventListener('keydown', (event) => {
  const move = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
  if (!move) return;
  event.preventDefault();
  const next = ([...tabs.children].indexOf(document.activeElement) + move + ISLER.length) % ISLER.length;
  tabs.children[next].focus();
  show(next);
});
show(0);
comet.set('bekle');
// Açılış bir kez oynar; dokununca ya da bir tuşa basınca geçilir.
{
  const root = document.getElementById('acilis');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || sessionStorage.getItem('acildi')) root.remove();
  else {
    try { sessionStorage.setItem('acildi', '1'); } catch {}
    addEventListener('pointerdown', () => root.isConnected && root.remove(), { once: true });
    window.Comet.intro({ root, target: document.getElementById('comet') }).then(() => comet.set('bitti', 1400));
  }
}
// Bölümler kaydırdıkça belirir.
{
  const seen = new IntersectionObserver((list) => list.forEach((one) => one.isIntersecting && (one.target.classList.add('gorundu'), seen.unobserve(one.target))), { threshold: 0.12 });
  for (const node of document.querySelectorAll('section.band .in > *, .yetki > div, .liste li, details')) {
    node.classList.add('belir');
    seen.observe(node);
  }
}
// İndir düğmesine basınca kıvılcım.
for (const node of document.querySelectorAll('.dugme')) node.addEventListener('click', (event) => window.Efekt.burst(event.clientX, event.clientY, { count: 40, spread: 1.6 }));
// Terminal bölümü: aynı gövde, kareler yerine rakamlarla.
{
  const art = document.getElementById('cizim');
  const body = new window.Comet.Body(108, 44);
  const draw = () => {
    body.step(0.08);
    let text = '';
    for (let y = 0; y < body.rows; y += 2) {
      for (let x = 0; x < body.cols; x += 1) text += Math.max(body.light[y * body.cols + x], body.light[(y + 1) * body.cols + x] ?? 0) > 0.12 ? (Math.random() > 0.5 ? '1' : '0') : ' ';
      text += '\n';
    }
    art.textContent = text;
  };
  for (let n = 0; n < 30; n += 1) body.step(0.05);
  draw();
  let timer = 0;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) new IntersectionObserver(([entry]) => {
    clearInterval(timer);
    if (entry.isIntersecting) timer = setInterval(draw, 110);
  }).observe(art);
}

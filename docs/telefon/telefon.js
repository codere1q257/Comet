// Sayfa başka bir sitenin içine gizlice gömülemez.
if (top !== self) document.documentElement.replaceChildren();
const comet = window.Comet.make(document.getElementById('comet'), { cells: 52 });
comet.set('bitti', 1600);
document.querySelector('.dugme').addEventListener('click', (event) => window.Efekt.burst(event.clientX, event.clientY, { count: 40, spread: 1.6 }));

const env = document.querySelector('.env');
env.addEventListener('click', () => {
  env.classList.add('open');
  env.setAttribute('aria-expanded', 'true');
  setTimeout(() => document.querySelector('.letter').hidden = false, 1400);
});

document.documentElement.classList.add('js');
const seen = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) i.target.classList.add('show');
}), { threshold: 0.15 });
document.querySelectorAll('figure').forEach(f => seen.observe(f));

document.querySelector('.heart').addEventListener('click', () => {
  for (let n = 0; n < 30; n++) {
    const h = document.createElement('span');
    h.className = 'fly';
    h.textContent = '♥';
    h.style.left = Math.random() * 95 + 'vw';
    h.style.fontSize = 16 + Math.random() * 34 + 'px';
    h.style.animationDelay = Math.random() + 's';
    h.addEventListener('animationend', () => h.remove());
    document.body.append(h);
  }
});

// Deepan Kumar portfolio interactions
const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('primary-nav');
const navLinks = document.querySelectorAll('.nav-link');

function closeMenu() {
  nav.classList.remove('open');
  menuToggle.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
}
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});
navLinks.forEach(link => link.addEventListener('click', closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 700) closeMenu(); });

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Highlight the current section in the navigation.
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

// Back-to-top control and footer year.
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500), { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form: uses the visitor's email app (no server or paid form service required).
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const portfolioEmail = 'deepanece579@gmail.com'; // CHANGE THIS to your real email address.
  if (portfolioEmail === 'deepanece579@gmail.com') {
    document.getElementById('form-note').textContent = 'Setup needed: replace deepanece579@gmail.com in script.js and the contact links in index.html with your real email.';
    return;
  }
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(`Portfolio enquiry from ${data.get('name')}`);
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
  window.location.href = `mailto:${portfolioEmail}?subject=${subject}&body=${body}`;
});

// Animated circuit paths and occasional electrical sparks.
const canvas = document.getElementById('circuit-canvas');
const ctx = canvas.getContext('2d');
let width = 0, height = 0, dpr = 1, traces = [], sparks = [];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function resizeCanvas() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth; height = window.innerHeight;
  canvas.width = width * dpr; canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  createTraces();
}
function createTraces() {
  traces = [];
  const cols = Math.ceil(width / 105);
  const rows = Math.ceil(height / 105);
  for (let i = 0; i < Math.min(cols * rows * 0.32, 75); i++) {
    const x = Math.random() * width, y = Math.random() * height;
    const len = 25 + Math.random() * 90;
    const horizontal = Math.random() > .5;
    traces.push({ x, y, len, horizontal, phase: Math.random() * Math.PI * 2, speed: .4 + Math.random() * .8 });
  }
}
function addSpark() {
  if (sparks.length < 15) sparks.push({ x: Math.random() * width, y: Math.random() * height, life: 1, size: 1 + Math.random() * 2, angle: Math.random() * Math.PI * 2 });
}
function drawCircuit(time) {
  ctx.clearRect(0, 0, width, height);
  traces.forEach(t => {
    ctx.beginPath(); ctx.strokeStyle = 'rgba(30,160,220,.12)'; ctx.lineWidth = 1;
    if (t.horizontal) {
      ctx.moveTo(t.x, t.y); ctx.lineTo(t.x + t.len, t.y); ctx.lineTo(t.x + t.len, t.y + 16);
    } else {
      ctx.moveTo(t.x, t.y); ctx.lineTo(t.x, t.y + t.len); ctx.lineTo(t.x + 16, t.y + t.len);
    }
    ctx.stroke();
    const p = (time * .00035 * t.speed + t.phase) % 1;
    const px = t.horizontal ? t.x + t.len * p : t.x;
    const py = t.horizontal ? t.y : t.y + t.len * p;
    ctx.beginPath(); ctx.fillStyle = 'rgba(65,218,255,.7)'; ctx.shadowBlur = 9; ctx.shadowColor = '#16baff';
    ctx.arc(px, py, 1.5, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  });
  sparks.forEach(s => {
    s.life -= .018;
    ctx.beginPath(); ctx.fillStyle = `rgba(92,226,255,${Math.max(s.life, 0)})`; ctx.shadowBlur = 12; ctx.shadowColor = '#16baff';
    ctx.arc(s.x, s.y, s.size * Math.max(s.life, 0), 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0;
  });
  sparks = sparks.filter(s => s.life > 0);
  if (Math.random() < .035) addSpark();
  if (!reduceMotion) requestAnimationFrame(drawCircuit);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();
if (reduceMotion) drawCircuit(0); else requestAnimationFrame(drawCircuit);

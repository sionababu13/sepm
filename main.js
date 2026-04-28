// Scroll reveal
const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });
reveals.forEach(r => revealObserver.observe(r));

// Active nav link
const navLinks = document.querySelectorAll('.nav-links a');
const currentPage = location.pathname.split('/').pop() || 'SEPM.html';
navLinks.forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === 'SEPM.html' && href === 'SEPM.html')) {
    a.classList.add('active');
  }
});

// Accordion
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.closest('.accordion-item');
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.closest('.tab-group');
    const target = btn.dataset.tab;
    group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    group.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    group.querySelector(`#${target}`).classList.add('active');
  });
});

// Float to top button
const floatBtn = document.getElementById('floatTop');
if (floatBtn) {
  window.addEventListener('scroll', () => {
    floatBtn.classList.toggle('show', window.scrollY > 400);
  });
  floatBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Dark mode toggle
const dmToggle = document.getElementById('dmToggle');
if (dmToggle) {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  dmToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    dmToggle.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
  });
  dmToggle.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
}

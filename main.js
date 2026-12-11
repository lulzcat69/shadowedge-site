// ShadowEdge website. Small, dependency-free.
document.documentElement.classList.add('js');

// Mobile nav
const nav = document.querySelector('.nav');
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
document.querySelectorAll('#navLinks a').forEach(a =>
  a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); })
);

// Reveal on scroll (content stays visible if JS or IntersectionObserver is unavailable)
const targets = document.querySelectorAll(
  '.section .eyebrow, .section .display, .section .lead, .about > p, .card, .engine, .checklist li, .standard__col, ' +
  '.compat, .risk-note, .research-row, .step, .tl, .faq, .cta__ctas'
);
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${(i % 3) * 70}ms`; io.observe(el); });
}

// Reveal cards on scroll
const cards = [...document.querySelectorAll('.learn-card')];
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.2 });
cards.forEach(c => io.observe(c));

// Keyboard navigation: ← → to move focus, Enter to activate link
let focused = 0;
function focusCard(i) {
  focused = (i + cards.length) % cards.length;
  cards[focused].scrollIntoView({ behavior:'smooth', block:'center' });
  cards[focused].focus({ preventScroll:true });
}
cards.forEach(c => c.setAttribute('tabindex','0'));
document.addEventListener('keydown', (e) => {
  if (['ArrowLeft','ArrowRight'].includes(e.key)) {
    e.preventDefault();
    focusCard(focused + (e.key === 'ArrowRight' ? 1 : -1));
  }
  if (e.key === 'Enter' && document.activeElement.classList.contains('learn-card')) {
    const link = document.activeElement.querySelector('a');
    if (link) link.click();
  }
});

// Ripple on button click
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.learn-card a');
  if (!btn) return;
  const r = document.createElement('span');
  r.className = 'ripple';
  const rect = btn.getBoundingClientRect();
  r.style.left = (e.clientX - rect.left) + 'px';
  r.style.top  = (e.clientY - rect.top) + 'px';
  btn.appendChild(r);
  setTimeout(() => r.remove(), 650);
});

// (Optional) tiny easter egg: press "H" to highlight all links briefly
document.addEventListener('keydown', (e) => {
  if (e.key.toLowerCase() !== 'h') return;
  document.querySelectorAll('.learn-card a').forEach(a => {
    a.style.boxShadow = '0 0 0 4px rgba(0,227,255,.35)';
    setTimeout(() => a.style.boxShadow = '', 600);
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const events = document.querySelectorAll(".event");
  const revealOnScroll = () => {
    const trigger = window.innerHeight * 0.85;
    events.forEach(event => {
      const top = event.getBoundingClientRect().top;
      if (top < trigger) {
        event.classList.add("visible");
      }
    });
  };
  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();
});
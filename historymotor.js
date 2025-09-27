// Reveal timeline items on scroll
document.addEventListener("scroll", () => {
  const items = document.querySelectorAll(".timeline-item");
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(item => {
    const itemTop = item.getBoundingClientRect().top;
    if (itemTop < triggerBottom) {
      item.style.opacity = 1;
      item.style.transform = "translateY(0)";
    }
  });
});


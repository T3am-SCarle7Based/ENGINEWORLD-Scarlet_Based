// script.js
document.addEventListener("DOMContentLoaded", () => {
  const soonText = document.querySelector(".coming-soon p strong");
  if (soonText) {
    setInterval(() => {
      soonText.style.visibility = (soonText.style.visibility === "hidden") ? "visible" : "hidden";
    }, 600);
  }
});

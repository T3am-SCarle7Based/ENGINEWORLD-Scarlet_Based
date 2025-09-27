// FILTERING
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".vehicle-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.dataset.category;
    cards.forEach(card => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// EXPAND / COLLAPSE
const expandBtns = document.querySelectorAll(".expand-btn");
expandBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const info = btn.nextElementSibling;
    info.style.display = (info.style.display === "block") ? "none" : "block";
  });
});

// TRIVIA TICKER
const triviaList = [
  "Did you know? The Toyota Corolla is the best-selling car of all time.",
  "The first motorcycle was built in 1885 by Gottlieb Daimler.",
  "Bugatti Chiron’s tires alone cost over $40,000 to replace.",
  "The Ford Model T could run on gasoline, ethanol, or both.",
  "The Kawasaki Ninja H2R can hit speeds of over 400 km/h."
];
let triviaIndex = 0;
setInterval(() => {
  triviaIndex = (triviaIndex + 1) % triviaList.length;
  document.getElementById("trivia-text").textContent = triviaList[triviaIndex];
}, 5000);



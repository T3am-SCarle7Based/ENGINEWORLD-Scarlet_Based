// --- Elements
const searchInput = document.getElementById('searchInput');
const minSlider   = document.getElementById('yearRangeMin');
const maxSlider   = document.getElementById('yearRangeMax');
const yearMinText = document.getElementById('yearMin');
const yearMaxText = document.getElementById('yearMax');
const resetBtn    = document.getElementById('resetBtn');
const events      = [...document.querySelectorAll('.event')];
const factBtn     = document.getElementById('factBtn');
const factText    = document.getElementById('factText');

// --- Fun facts (short & punchy)
const facts = [
  "Bertha Benz drove ~106 km in 1888 to prove the Motorwagen’s practicality.",
  "The Model T’s moving assembly line cut build time from 12 hours to ~90 minutes.",
  "Volvo made the 3-point seatbelt patent open for safety worldwide.",
  "Early cars used hand cranks before electric starters became common in the 1910s.",
  "Aerodynamics became critical as cars regularly exceeded 100 km/h.",
  "Catalytic converters in the 1970s slashed toxic exhaust gases.",
  "First Speeding Ticket – The very first speeding ticket was issued in 1896 in England… the driver was going 8 mph!",
  "Wipers Invented by a Woman – Mary Anderson invented the windshield wiper in 1903 after seeing streetcar drivers struggle in the rain.",
  "World’s Longest Car – The longest car ever built is a limousine stretching 100 feet (30.5m) with 26 wheels, even featuring a swimming pool and helipad.",
  "Most Expensive Car Ever Sold – A 1955 Mercedes-Benz 300 SLR Uhlenhaut Coupe sold for $143 million at auction in 2022.",
  "Most Popular Car Color – Globally, white has been the most popular car color for over a decade.",
  "First Car Radio – The first car radios appeared in the 1920s; before that, people used phonographs in their cars.",
  "Hybrids recover braking energy using regenerative systems.",
  "Modern cars can receive over-the-air software updates like smartphones."
];

// --- Helpers
function clampYears() {
  // Ensure min <= max with a 0-year gap allowed
  if (+minSlider.value > +maxSlider.value) {
    [minSlider.value, maxSlider.value] = [maxSlider.value, minSlider.value];
  }
  yearMinText.textContent = minSlider.value;
  yearMaxText.textContent = maxSlider.value;
}

function filter() {
  const q = searchInput.value.trim().toLowerCase();
  const minY = +minSlider.value;
  const maxY = +maxSlider.value;

  events.forEach(ev => {
    const year = +ev.dataset.year;
    const text = (ev.innerText + " " + (ev.dataset.tags || "")).toLowerCase();
    const matchesYear = year >= minY && year <= maxY;
    const matchesText = q === "" || text.includes(q);

    ev.style.display = (matchesYear && matchesText) ? "grid" : "none";
  });
}

function resetFilters() {
  searchInput.value = "";
  minSlider.value = minSlider.min;
  maxSlider.value = maxSlider.max;
  clampYears();
  filter();
}

function randomFact() {
  const pick = facts[Math.floor(Math.random() * facts.length)];
  factText.textContent = pick;
}

// --- Wire up
[minSlider, maxSlider].forEach(s => s.addEventListener('input', () => { clampYears(); filter(); }));
searchInput.addEventListener('input', filter);
resetBtn.addEventListener('click', resetFilters);
factBtn.addEventListener('click', randomFact);

// --- Init
clampYears();
filter();
randomFact();

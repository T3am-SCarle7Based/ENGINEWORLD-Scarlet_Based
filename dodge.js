const jeep = document.getElementById("jeep");
const deer = document.getElementById("deer");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("game-over");
const finalScore = document.getElementById("final-score");

let score = 0;
let isJumping = false;
let isGameOver = false;
let deerSpeed = 2000; // ms
let scoreInterval;
let collisionCheck;

// Jump function
function jump() {
  if (!isJumping && !isGameOver) {
    jeep.classList.add("jump");
    isJumping = true;
    setTimeout(() => {
      jeep.classList.remove("jump");
      isJumping = false;
    }, 600);
  }
}

// Keyboard + Touch controls
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") jump();
});
document.addEventListener("touchstart", jump);

// Start the game loop
function startGame() {
  score = 0;
  deerSpeed = 2000;
  isGameOver = false;
  scoreDisplay.textContent = "Score: 0";
  gameOverScreen.classList.add("hidden");

  // Reset deer animation
  deer.style.animation = `moveDeer ${deerSpeed}ms linear infinite`;

  // Score system
  scoreInterval = setInterval(() => {
    score++;
    scoreDisplay.textContent = "Score: " + score;

    // Increase speed every 10 points
    if (score % 10 === 0 && deerSpeed > 800) {
      deerSpeed -= 200;
      deer.style.animation = `moveDeer ${deerSpeed}ms linear infinite`;
    }
  }, 1000);

  // Collision check
  collisionCheck = setInterval(() => {
    const jeepBottom = parseInt(window.getComputedStyle(jeep).getPropertyValue("bottom"));
    const deerLeft = parseInt(window.getComputedStyle(deer).getPropertyValue("right"));

    if (deerLeft > window.innerWidth - 150 && deerLeft < window.innerWidth - 70 && jeepBottom <= 50) {
      endGame();
    }
  }, 10);
}

// End game
function endGame() {
  isGameOver = true;
  clearInterval(scoreInterval);
  clearInterval(collisionCheck);
  deer.style.animation = "none"; // stop deer
  finalScore.textContent = "Your Score: " + score;
  gameOverScreen.classList.remove("hidden");
}

// Restart
function restartGame() {
  startGame();
}

// Auto start when loaded
startGame();

let secretNumber = 24; // fixed number
let attempts = 0;
let gameOver = false;

const guessInput = document.getElementById('guessInput');
const messageBox = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const attemptsDiv = document.getElementById('attempts');
const attemptCount = document.getElementById('attemptCount');
const stats = document.getElementById('stats');
const finalStats = document.getElementById('finalStats');
const finalNumber = document.getElementById('finalNumber');

function handleGuess() {
  if (gameOver) return;
  const guess = parseInt(guessInput.value);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    messageBox.textContent = "❌ Enter a valid number between 1 and 100!";
    messageBox.className = "message";
    return;
  }

  attempts++;
  attemptsDiv.classList.add("show");
  attemptCount.textContent = attempts;

  if (guess === secretNumber) {
    messageBox.textContent = `🎉 Correct! You guessed the number ${secretNumber}!`;
    messageBox.className = "message correct";
    gameOver = true;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    resetBtn.classList.add("show");
    stats.classList.add("show");
    finalNumber.textContent = secretNumber;
    finalStats.textContent = `Total Attempts: ${attempts}`;
  } else if (guess < secretNumber) {
    messageBox.textContent = "📈 Too low! Try a higher number.";
    messageBox.className = "message too-low";
  } else {
    messageBox.textContent = "📉 Too high! Try a lower number.";
    messageBox.className = "message too-high";
  }

  guessInput.value = '';
  guessInput.focus();
}

function resetGame() {
  attempts = 0;
  gameOver = false;
  guessInput.disabled = false;
  submitBtn.disabled = false;
  guessInput.value = '';
  messageBox.textContent = "Start guessing to begin!";
  messageBox.className = "message";
  resetBtn.classList.remove("show");
  attemptsDiv.classList.remove("show");
  stats.classList.remove("show");
  guessInput.focus();
}

submitBtn.addEventListener('click', handleGuess);
resetBtn.addEventListener('click', resetGame);

guessInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !gameOver) handleGuess();
});

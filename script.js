function getComputerChoice() {
  const choices = ['rock', 'paper', 'scissors'];
  return choices[Math.floor(Math.random() * choices.length)];
}

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

function updateBanner(text, status) {
  const banner = document.getElementById("result");
  banner.textContent = text;
  banner.className = `banner ${status} animate`;

  // Remove animation class so it can re-trigger next time
  setTimeout(() => banner.classList.remove("animate"), 600);
}

function playRound(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    updateBanner(`🤝 It's a tie! You both chose ${humanChoice}.`, "tie");
    return;
  }

  const win =
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper');

  if (win) {
    humanScore++;
    updateBanner(`✅ You win! ${emoji(humanChoice)} beats ${emoji(computerChoice)}.`, "win");
  } else {
    computerScore++;
    updateBanner(`❌ You lose! ${emoji(computerChoice)} beats ${emoji(humanChoice)}.`, "lose");
  }
}

function emoji(choice) {
  return choice === "rock" ? "🪨 Rock" :
         choice === "paper" ? "📄 Paper" :
         "✂️ Scissors";
}

function handleChoice(playerSelection) {
  if (roundsPlayed >= 5) return;

  highlightChoice(playerSelection);

  const computerSelection = getComputerChoice();
  playRound(playerSelection, computerSelection);

  document.getElementById("score").textContent =
    `Round ${roundsPlayed + 1}/5 — You: ${humanScore} | Computer: ${computerScore}`;

  roundsPlayed++;

  if (roundsPlayed === 5) {
    setTimeout(() => {
      updateBanner(
        humanScore > computerScore
          ? `🎉 You win the match!`
          : `💻 Computer wins the match!`,
        humanScore > computerScore ? "win" : "lose"
      );
      document.getElementById("restart-btn").style.display = "inline-block";
    }, 500);
  }
}

function highlightChoice(choice) {
  const btn = document.getElementById(choice);
  btn.classList.add("active");
  setTimeout(() => btn.classList.remove("active"), 200);
}

function startGame() {
  humanScore = 0;
  computerScore = 0;
  roundsPlayed = 0;
  updateBanner("Make your move!", "");
  document.getElementById("score").textContent =
    "Round 0/5 — You: 0 | Computer: 0";
  document.getElementById("restart-btn").style.display = "none";
}

document.getElementById('restart-btn').addEventListener('click', startGame);
document.getElementById("rock").addEventListener("click", () => handleChoice("rock"));
document.getElementById("paper").addEventListener("click", () => handleChoice("paper"));
document.getElementById("scissors").addEventListener("click", () => handleChoice("scissors"));

startGame();

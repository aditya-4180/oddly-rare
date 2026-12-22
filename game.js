
const tiers = [
  "Common",
  "Uncommon",
  "Rare",
  "Super Rare",
  "Ultra Rare",
  "Legendary",
  "Mythic"
];

const tierPoints = [50, 75, 100, 125, 150, 175, 200];

const niches = [
  ["Music", "Playing guitar", 1],
  ["Music", "Collecting obscure vinyl records", 4],
  ["Music", "Knowing every song from a niche 1980s band", 5],
  ["Music", "Beatboxing", 2],

  ["Games", "Speedrunning a classic platform game", 4],
  ["Games", "Playing chess", 1],
  ["Games", "Completing a game without taking damage", 5],
  ["Games", "Building elaborate Minecraft redstone machines", 3],

  ["Animals", "Keeping freshwater shrimp", 4],
  ["Animals", "Owning a pet dog", 0],
  ["Animals", "Birdwatching", 2],
  ["Animals", "Studying deep-sea organisms", 6],

  ["Internet culture", "Knowing obscure internet memes", 3],
  ["Internet culture", "Maintaining a personal blog", 2],
  ["Internet culture", "Collecting vintage web domains", 5],

  ["Hobbies", "Amateur astronomy", 3],
  ["Hobbies", "Lock picking as a hobby", 4],
  ["Hobbies", "Gardening", 0],
  ["Hobbies", "Building miniature ship models", 5],

  ["Food & drink", "Making sourdough bread", 2],
  ["Food & drink", "Collecting rare hot sauces", 4],
  ["Food & drink", "Home espresso brewing", 2],
  ["Food & drink", "Foraging wild mushrooms", 5],

  ["Internet culture", "Creating pixel art", 2],
  ["Games", "Designing tabletop role-playing campaigns", 3]
];

let round = [];
let index = 0;
let score = 0;
let answers = [];
let player = "Player";

const $ = id => document.getElementById(id);

// Show or hide category selection
$("mode").onchange = () => {
  $("categoryWrap").hidden = $("mode").value !== "category";
};

// Start game
$("start").onclick = start;
$("next").onclick = next;
$("again").onclick = () => {
  $("results").hidden = true;
  $("setup").hidden = false;
};

function start() {
  player = $("nickname").value.trim() || "Player";

  let pool = niches.filter(n =>
    $("mode").value !== "category" ||
    $("category").value === "All" ||
    n[0] === $("category").value
  );

  round = [...pool].sort(() => Math.random() - 0.5).slice(0, 5);

  if (round.length < 5) {
    round = [...niches].sort(() => Math.random() - 0.5).slice(0, 5);
  }

  index = 0;
  score = 0;
  answers = [];

  $("setup").hidden = true;
  $("quiz").hidden = false;

  showQuestion();
}

// Display current question
function showQuestion() {
  const q = round[index];

  $("progress").textContent = `Question ${index + 1} of 5`;
  $("runningScore").textContent = `${score} points`;
  $("bar").style.width = `${(index + 1) * 20}%`;

  $("cat").textContent = q[0];
  $("prompt").textContent = q[1];
  $("feedback").textContent = "";
  $("next").hidden = true;

  $("choices").innerHTML = "";

  tiers.forEach((tier, i) => {
    const button = document.createElement("button");
    button.textContent = tier;

    button.onclick = () => choose(i, button);

    $("choices").appendChild(button);
  });
}

// Calculate score and reveal answer
function choose(guess, button) {
  if ($("choices").dataset.locked) return;

  $("choices").dataset.locked = "1";

  const q = round[index];
  const difference = Math.abs(guess - q[2]);

  const bonus =
    difference === 0 ? 300 :
    difference === 1 ? 150 :
    difference === 2 ? 50 : 0;

  const earned = tierPoints[q[2]] * (difference === 0 ? 1 : 0) + bonus;

  score += earned;

  $("feedback").textContent =
    difference === 0
      ? `Correct! ${tiers[q[2]]} · +${earned} points`
      : `The correct rarity was ${tiers[q[2]]}. +${earned} points`;

  answers.push({
    niche: q[1],
    guess: tiers[guess],
    actual: tiers[q[2]],
    points: earned
  });

  [...$("choices").children].forEach(b => b.disabled = true);

  button.classList.add("selected");

  $("runningScore").textContent = `${score} points`;

  $("next").hidden = false;
  $("next").textContent =
    index === 4 ? "See final score" : "Next question →";

  delete $("choices").dataset.locked;
}

// Move to next question
function next() {
  index++;

  if (index < 5) {
    showQuestion();
  } else {
    finish();
  }
}

// Display final results
function finish() {
  $("quiz").hidden = true;
  $("results").hidden = false;

  $("finalScore").textContent = `${score} points`;

  const correct = answers.filter(
    a => a.guess === a.actual
  ).length;

  $("summary").textContent =
    `${correct} out of 5 exact guesses, ${player}!`;

  $("breakdown").innerHTML = answers.map((a, i) => `
    <div class="result-row">
      <span>
        ${i + 1}. ${escapeHtml(a.niche)}<br>
        <small>${a.guess} · Actual: ${a.actual}</small>
      </span>
      <strong>+${a.points}</strong>
    </div>
  `).join("");

  // Save local leaderboard
  let board = JSON.parse(
    localStorage.getItem("oddlyRareBoard") || "[]"
  );

  board.push({ player, score });

  board.sort((a, b) => b.score - a.score);
  board = board.slice(0, 10);

  localStorage.setItem(
    "oddlyRareBoard",
    JSON.stringify(board)
  );

  $("leaderboard").innerHTML = board.map(x =>
    `<li>${escapeHtml(x.player)} — ${x.score} pts</li>`
  ).join("");
}

// Prevent HTML injection in displayed names and niches
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

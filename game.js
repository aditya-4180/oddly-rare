
/* =========================================================
   ODDLY RARE — GAME ENGINE
   Version 1.0 — Local prototype

   Features:
   - Multiple category selection
   - Mystery Mode
   - Five questions per round
   - Typed answer validation
   - Seven rarity tiers
   - Provisional rarity scoring
   - Rarity reveal animations
   - Results and local leaderboard

   NOTE:
   Rarity values are curated starter estimates.
   They are NOT real community statistics.
========================================================= */


/* =========================================================
   1. GAME CONFIGURATION
========================================================= */

const TIERS = [
  {
    name: "Basic",
    points: 50,
    className: "tier-basic",
    color: "#94a3b8"
  },
  {
    name: "Uncommon",
    points: 100,
    className: "tier-uncommon",
    color: "#22c55e"
  },
  {
    name: "Hidden Gem",
    points: 200,
    className: "tier-hidden",
    color: "#38bdf8"
  },
  {
    name: "Underground",
    points: 350,
    className: "tier-underground",
    color: "#a78bfa"
  },
  {
    name: "Cult Classic",
    points: 550,
    className: "tier-cult",
    color: "#f97316"
  },
  {
    name: "Legendary Find",
    points: 800,
    className: "tier-legendary",
    color: "#facc15"
  },
  {
    name: "One of One",
    points: 1200,
    className: "tier-one"
  }
];

const QUESTIONS_PER_ROUND = 5;

const LEADERBOARD_KEY = "oddlyRareBoard";

const CATEGORY_NAMES = [
  "Games",
  "Anime",
  "Music",
  "Movies",
  "Animals",
  "Internet culture",
  "Sports",
  "Hobbies",
  "Food & drink"
];


/* =========================================================
   2. STARTER QUESTION DATABASE

   Structure:
   category: Question category
   prompt: Question shown to player
   answers: Accepted answers and aliases
   tier: Rarity index (0 to 6)

   Add more questions and answers here later.
========================================================= */

const QUESTION_DATABASE = [

  // ================= GAMES =================

  {
    category: "Games",
    prompt: "Name a video game starting with M.",
    answers: [
      { value: "Minecraft", aliases: ["minecraft"], tier: 0 },
      { value: "Mario", aliases: ["super mario", "super mario bros"], tier: 0 },
      { value: "Metroid", aliases: ["metroid prime"], tier: 2 },
      { value: "Morrowind", aliases: ["the elder scrolls morrowind"], tier: 3 },
      { value: "Moonlighter", aliases: [], tier: 4 },
      { value: "Minit", aliases: [], tier: 5 },
      { value: "Mundaun", aliases: [], tier: 6 }
    ]
  },

  {
    category: "Games",
    prompt: "Name a game developed by FromSoftware.",
    answers: [
      { value: "Elden Ring", aliases: ["eldenring"], tier: 0 },
      { value: "Dark Souls", aliases: ["dark souls 1"], tier: 0 },
      { value: "Bloodborne", aliases: [], tier: 1 },
      { value: "Sekiro", aliases: ["sekiro shadows die twice"], tier: 1 },
      { value: "Armored Core VI", aliases: ["armored core 6"], tier: 2 },
      { value: "King's Field", aliases: ["kings field"], tier: 4 }
    ]
  },

  {
    category: "Games",
    prompt: "Name a Minecraft hostile mob.",
    answers: [
      { value: "Zombie", aliases: [], tier: 0 },
      { value: "Skeleton", aliases: [], tier: 0 },
      { value: "Creeper", aliases: [], tier: 0 },
      { value: "Warden", aliases: [], tier: 1 },
      { value: "Phantom", aliases: [], tier: 2 },
      { value: "Hoglin", aliases: [], tier: 3 },
      { value: "Shulker", aliases: [], tier: 2 }
    ]
  },


  // ================= ANIME =================

  {
    category: "Anime",
    prompt: "Name an anime starting with A.",
    answers: [
      { value: "Attack on Titan", aliases: ["aot", "shingeki no kyojin"], tier: 0 },
      { value: "Assassination Classroom", aliases: [], tier: 1 },
      { value: "Akame ga Kill", aliases: ["akame ga kill"], tier: 1 },
      { value: "Angel Beats", aliases: [], tier: 2 },
      { value: "Aria", aliases: ["aria the animation"], tier: 3 },
      { value: "A Place Further Than the Universe", aliases: ["yorimoi"], tier: 4 }
    ]
  },

  {
    category: "Anime",
    prompt: "Name an anime with an overpowered main character.",
    answers: [
      { value: "One Punch Man", aliases: ["opm"], tier: 0 },
      { value: "Overlord", aliases: [], tier: 1 },
      { value: "The Misfit of Demon King Academy", aliases: ["misfit of demon king academy"], tier: 2 },
      { value: "The Eminence in Shadow", aliases: [], tier: 1 },
      { value: "Hellsing Ultimate", aliases: ["hellsing"], tier: 3 },
      { value: "Problem Children Are Coming from Another World", aliases: [], tier: 4 }
    ]
  },

  {
    category: "Anime",
    prompt: "Name an anime featuring a fantasy kingdom.",
    answers: [
      { value: "Yona of the Dawn", aliases: ["akatsuki no yona", "yona"], tier: 2 },
      { value: "The Seven Deadly Sins", aliases: ["nanatsu no taizai"], tier: 0 },
      { value: "The World Is Still Beautiful", aliases: ["soredemo sekai wa utsukushii"], tier: 4 },
      { value: "Magi", aliases: ["magi the labyrinth of magic"], tier: 1 },
      { value: "Record of Lodoss War", aliases: [], tier: 4 }
    ]
  },


  // ================= MUSIC =================

  {
    category: "Music",
    prompt: "Name a band from the 1980s.",
    answers: [
      { value: "Queen", aliases: [], tier: 0 },
      { value: "Metallica", aliases: [], tier: 0 },
      { value: "Bon Jovi", aliases: [], tier: 1 },
      { value: "The Cure", aliases: [], tier: 1 },
      { value: "Tears for Fears", aliases: [], tier: 2 },
      { value: "Cocteau Twins", aliases: [], tier: 3 },
      { value: "Talk Talk", aliases: [], tier: 4 }
    ]
  },

  {
    category: "Music",
    prompt: "Name a musical instrument.",
    answers: [
      { value: "Guitar", aliases: [], tier: 0 },
      { value: "Piano", aliases: [], tier: 0 },
      { value: "Violin", aliases: [], tier: 0 },
      { value: "Theremin", aliases: [], tier: 3 },
      { value: "Hang Drum", aliases: ["handpan"], tier: 3 },
      { value: "Hurdy-Gurdy", aliases: ["hurdy gurdy"], tier: 4 }
    ]
  },


  // ================= MOVIES =================

  {
    category: "Movies",
    prompt: "Name a science-fiction movie.",
    answers: [
      { value: "Interstellar", aliases: [], tier: 0 },
      { value: "The Matrix", aliases: ["matrix"], tier: 0 },
      { value: "Blade Runner", aliases: [], tier: 1 },
      { value: "Arrival", aliases: [], tier: 1 },
      { value: "Moon", aliases: [], tier: 3 },
      { value: "Primer", aliases: [], tier: 4 },
      { value: "Coherence", aliases: [], tier: 3 }
    ]
  },

  {
    category: "Movies",
    prompt: "Name an animated movie.",
    answers: [
      { value: "Toy Story", aliases: [], tier: 0 },
      { value: "Spirited Away", aliases: [], tier: 0 },
      { value: "Your Name", aliases: ["kimi no na wa"], tier: 1 },
      { value: "The Iron Giant", aliases: [], tier: 2 },
      { value: "The Red Turtle", aliases: [], tier: 4 },
      { value: "Wolfwalkers", aliases: [], tier: 3 }
    ]
  },


  // ================= ANIMALS =================

  {
    category: "Animals",
    prompt: "Name an animal that lives in the deep sea.",
    answers: [
      { value: "Anglerfish", aliases: [], tier: 1 },
      { value: "Giant Squid", aliases: [], tier: 1 },
      { value: "Goblin Shark", aliases: [], tier: 2 },
      { value: "Vampire Squid", aliases: [], tier: 3 },
      { value: "Dumbo Octopus", aliases: [], tier: 3 },
      { value: "Barreleye Fish", aliases: ["barreleye"], tier: 4 }
    ]
  },

  {
    category: "Animals",
    prompt: "Name an animal that can change its colour.",
    answers: [
      { value: "Chameleon", aliases: [], tier: 0 },
      { value: "Octopus", aliases: [], tier: 1 },
      { value: "Cuttlefish", aliases: [], tier: 2 },
      { value: "Mimic Octopus", aliases: [], tier: 3 },
      { value: "Peacock Flounder", aliases: [], tier: 4 }
    ]
  },


  // ================= INTERNET CULTURE =================

  {
    category: "Internet culture",
    prompt: "Name an internet meme.",
    answers: [
      { value: "Rickroll", aliases: ["rick roll"], tier: 0 },
      { value: "Doge", aliases: [], tier: 0 },
      { value: "Nyan Cat", aliases: [], tier: 1 },
      { value: "Keyboard Cat", aliases: [], tier: 2 },
      { value: "Badger Badger Badger", aliases: [], tier: 3 },
      { value: "Dancing Baby", aliases: [], tier: 4 }
    ]
  },

  {
    category: "Internet culture",
    prompt: "Name a website that became famous in the early internet era.",
    answers: [
      { value: "YouTube", aliases: [], tier: 0 },
      { value: "Wikipedia", aliases: [], tier: 0 },
      { value: "Neopets", aliases: [], tier: 2 },
      { value: "Newgrounds", aliases: [], tier: 2 },
      { value: "GeoCities", aliases: ["geocities"], tier: 3 },
      { value: "Homestar Runner", aliases: [], tier: 4 }
    ]
  },


  // ================= SPORTS =================

  {
    category: "Sports",
    prompt: "Name a sport played with a ball.",
    answers: [
      { value: "Football", aliases: ["soccer"], tier: 0 },
      { value: "Basketball", aliases: [], tier: 0 },
      { value: "Tennis", aliases: [], tier: 0 },
      { value: "Handball", aliases: [], tier: 1 },
      { value: "Sepak Takraw", aliases: ["sepak"], tier: 4 },
      { value: "Polo", aliases: [], tier: 2 }
    ]
  },


  // ================= HOBBIES =================

  {
    category: "Hobbies",
    prompt: "Name a creative hobby.",
    answers: [
      { value: "Drawing", aliases: ["sketching"], tier: 0 },
      { value: "Photography", aliases: [], tier: 0 },
      { value: "Pottery", aliases: [], tier: 1 },
      { value: "Miniature Painting", aliases: [], tier: 2 },
      { value: "Bookbinding", aliases: [], tier: 3 },
      { value: "Ship Modelling", aliases: ["model ship building"], tier: 4 }
    ]
  },

  {
    category: "Hobbies",
    prompt: "Name a hobby involving collecting things.",
    answers: [
      { value: "Coin Collecting", aliases: ["numismatics"], tier: 1 },
      { value: "Stamp Collecting", aliases: ["philately"], tier: 1 },
      { value: "Vinyl Collecting", aliases: ["record collecting"], tier: 2 },
      { value: "Vintage Computer Collecting", aliases: [], tier: 4 },
      { value: "Antique Map Collecting", aliases: [], tier: 5 }
    ]
  },


  // ================= FOOD & DRINK =================

  {
    category: "Food & drink",
    prompt: "Name a type of bread.",
    answers: [
      { value: "Sourdough", aliases: [], tier: 0 },
      { value: "Baguette", aliases: [], tier: 0 },
      { value: "Naan", aliases: [], tier: 0 },
      { value: "Brioche", aliases: [], tier: 1 },
      { value: "Focaccia", aliases: [], tier: 2 },
      { value: "Injera", aliases: [], tier: 3 },
      { value: "Lefse", aliases: [], tier: 5 }
    ]
  },

  {
    category: "Food & drink",
    prompt: "Name a type of mushroom.",
    answers: [
      { value: "Button Mushroom", aliases: ["button"], tier: 0 },
      { value: "Shiitake", aliases: [], tier: 1 },
      { value: "Oyster Mushroom", aliases: [], tier: 1 },
      { value: "Lion's Mane", aliases: ["lions mane"], tier: 2 },
      { value: "Enoki", aliases: [], tier: 2 },
      { value: "Chicken of the Woods", aliases: [], tier: 4 }
    ]
  }

];


/* =========================================================
   3. GAME STATE
========================================================= */

let round = [];
let currentQuestion = 0;
let score = 0;
let answers = [];
let player = "Player";

let selectedCategories = ["Games"];
let gameMode = "category";
let answerLocked = false;


/* =========================================================
   4. DOM HELPERS
========================================================= */

const $ = id => document.getElementById(id);

function setText(id, value) {
  const element = $(id);

  if (element) {
    element.textContent = value;
  }
}

function showElement(id) {
  const element = $(id);

  if (element) {
    element.hidden = false;
  }
}

function hideElement(id) {
  const element = $(id);

  if (element) {
    element.hidden = true;
  }
}


/* =========================================================
   5. ANSWER NORMALISATION

   Makes answers less sensitive to:
   - Capitalisation
   - Extra spaces
   - Punctuation
   - Small formatting differences
========================================================= */

function normalizeAnswer(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ");
}


/* =========================================================
   6. SAFE HTML RENDERING
========================================================= */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


/* =========================================================
   7. CATEGORY SELECTION
========================================================= */

function setupCategories() {
  const cards = document.querySelectorAll(".category-card");

  cards.forEach(card => {

    card.addEventListener("click", () => {

      if (gameMode === "mystery") {
        gameMode = "category";
        updateModeButtons();
      }

      const category = card.dataset.category;

      if (!category) return;

      if (selectedCategories.includes(category)) {

        selectedCategories = selectedCategories.filter(
          item => item !== category
        );

        card.classList.remove("selected");

      } else {

        selectedCategories.push(category);
        card.classList.add("selected");

      }

      updateSelectionNote();
    });

  });

  updateSelectionNote();
}


function updateSelectionNote() {
  const note = $("selectionNote");

  if (!note) return;

  if (gameMode === "mystery") {
    note.textContent = "Mystery Mode: questions from every category.";
    return;
  }

  if (selectedCategories.length === 0) {
    note.textContent = "Select at least one category to continue.";
    return;
  }

  note.textContent =
    `${selectedCategories.length} categories selected.`;
}


/* =========================================================
   8. GAME MODE
========================================================= */

function setupModes() {

  const selectedModeButton = $("selectedMode");
  const mysteryModeButton = $("mysteryMode");

  if (selectedModeButton) {

    selectedModeButton.addEventListener("click", () => {

      gameMode = "category";

      updateModeButtons();
      updateSelectionNote();

    });

  }

  if (mysteryModeButton) {

    mysteryModeButton.addEventListener("click", () => {

      gameMode = "mystery";

      updateModeButtons();
      updateSelectionNote();

    });

  }
}


function updateModeButtons() {

  const selectedModeButton = $("selectedMode");
  const mysteryModeButton = $("mysteryMode");

  if (selectedModeButton) {
    selectedModeButton.classList.toggle(
      "active",
      gameMode === "category"
    );
  }

  if (mysteryModeButton) {
    mysteryModeButton.classList.toggle(
      "active",
      gameMode === "mystery"
    );
  }

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle(
      "selected",
      selectedCategories.includes(card.dataset.category)
    );
  });

}


/* =========================================================
   9. QUESTION SELECTION
========================================================= */

function getQuestionPool() {

  if (gameMode === "mystery") {
    return [...QUESTION_DATABASE];
  }

  return QUESTION_DATABASE.filter(question =>
    selectedCategories.includes(question.category)
  );

}


function shuffleArray(array) {

  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {

    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] =
      [shuffled[j], shuffled[i]];

  }

  return shuffled;

}


/* =========================================================
   10. START GAME
========================================================= */

function startGame() {

  player = $("nickname")?.value.trim() || "Player";

  if (
    gameMode === "category" &&
    selectedCategories.length === 0
  ) {
    alert("Please select at least one category!");
    return;
  }

  const pool = getQuestionPool();

  if (pool.length < QUESTIONS_PER_ROUND) {
    alert("Not enough questions available. Try another category.");
    return;
  }

  round = shuffleArray(pool).slice(0, QUESTIONS_PER_ROUND);

  currentQuestion = 0;
  score = 0;
  answers = [];
  answerLocked = false;

  hideElement("setup");
  hideElement("results");

  showElement("quiz");

  showQuestion();

}


/* =========================================================
   11. DISPLAY QUESTION
========================================================= */

function showQuestion() {

  const question = round[currentQuestion];

  if (!question) return;

  answerLocked = false;

  setText(
    "progress",
    `Question ${currentQuestion + 1} of ${QUESTIONS_PER_ROUND}`
  );

  setText("runningScore", `${score} points`);

  setText("cat", question.category);

  setText("prompt", question.prompt);

  const progressBar = $("bar");

  if (progressBar) {
    progressBar.style.width =
      `${((currentQuestion + 1) / QUESTIONS_PER_ROUND) * 100}%`;
  }

  setText("feedback", "");

  hideElement("next");
  hideElement("rewardReveal");

  const answerInput = $("answerInput");

  if (answerInput) {
    answerInput.value = "";
    answerInput.disabled = false;
    answerInput.focus();
  }

  const submitButton = $("submitAnswer");

  if (submitButton) {
    submitButton.disabled = false;
  }

  const reveal = $("rewardReveal");

  if (reveal) {
    reveal.className = "";
  }

}


/* =========================================================
   12. FIND ANSWER IN DATABASE
========================================================= */

function findAnswer(question, playerAnswer) {

  const normalisedInput = normalizeAnswer(playerAnswer);

  if (!normalisedInput) {
    return null;
  }

  return question.answers.find(entry => {

    const possibleAnswers = [
      entry.value,
      ...(entry.aliases || [])
    ];

    return possibleAnswers.some(answer =>
      normalizeAnswer(answer) === normalisedInput
    );

  });

}


/* =========================================================
   13. SUBMIT ANSWER
========================================================= */

function submitAnswer() {

  if (answerLocked) return;

  const input = $("answerInput");

  if (!input) return;

  const playerAnswer = input.value.trim();

  if (!playerAnswer) {

    setText("feedback", "Please enter an answer first.");

    input.focus();

    return;
  }

  const question = round[currentQuestion];

  const match = findAnswer(question, playerAnswer);

  if (!match) {

    setText(
      "feedback",
      "We couldn't recognise that answer in our starter database. Try another answer!"
    );

    input.focus();

    return;
  }

  const alreadyUsed = answers.some(answer =>
    answer.questionPrompt === question.prompt &&
    answer.canonicalAnswer === match.value
  );

  if (alreadyUsed) {

    setText(
      "feedback",
      "You've already submitted that answer!"
    );

    input.focus();

    return;
  }

  revealAnswer(match, playerAnswer, question);

}


/* =========================================================
   14. RARITY CALCULATION
========================================================= */

function getTier(tierIndex) {

  const safeIndex = Math.max(
    0,
    Math.min(TIERS.length - 1, Number(tierIndex) || 0)
  );

  return TIERS[safeIndex];

}


/* =========================================================
   15. REVEAL ANSWER
========================================================= */

function revealAnswer(match, playerAnswer, question) {

  answerLocked = true;

  const tier = getTier(match.tier);

  const earnedPoints = tier.points;

  score += earnedPoints;

  answers.push({

    questionPrompt: question.prompt,

    category: question.category,

    playerAnswer: playerAnswer,

    canonicalAnswer: match.value,

    tier: tier.name,

    tierIndex: match.tier,

    points: earnedPoints

  });

  const input = $("answerInput");

  if (input) {
    input.disabled = true;
  }

  const submitButton = $("submitAnswer");

  if (submitButton) {
    submitButton.disabled = true;
  }

  setText(
    "feedback",
    `Your answer: ${match.value}`
  );

  setText("revealedTier", tier.name);

  setText("earnedPoints", `+${earnedPoints} points`);

  setText("runningScore", `${score} points`);

  const reveal = $("rewardReveal");

  if (reveal) {

    reveal.className = "";

    // Trigger a fresh animation.
    void reveal.offsetWidth;

    reveal.classList.add(
      tier.className,
      "reveal-animation"
    );

    reveal.hidden = false;

  }

  const nextButton = $("next");

  if (nextButton) {

    nextButton.textContent =
      currentQuestion === QUESTIONS_PER_ROUND - 1
        ? "See final score →"
        : "Next question →";

    nextButton.hidden = false;

  }

}


/* =========================================================
   16. NEXT QUESTION
========================================================= */

function nextQuestion() {

  if (!answerLocked) return;

  currentQuestion++;

  if (currentQuestion < QUESTIONS_PER_ROUND) {

    showQuestion();

  } else {

    finishGame();

  }

}


/* =========================================================
   17. LOCAL LEADERBOARD
========================================================= */

function getLeaderboard() {

  try {

    const saved = localStorage.getItem(LEADERBOARD_KEY);

    return saved ? JSON.parse(saved) : [];

  } catch (error) {

    console.error("Could not read leaderboard:", error);

    return [];

  }

}


function saveLeaderboard() {

  const board = getLeaderboard();

  board.push({

    player: player,

    score: score,

    date: new Date().toISOString()

  });

  board.sort((a, b) => b.score - a.score);

  const topTen = board.slice(0, 10);

  try {

    localStorage.setItem(
      LEADERBOARD_KEY,
      JSON.stringify(topTen)
    );

  } catch (error) {

    console.error("Could not save leaderboard:", error);

  }

  return topTen;

}


function displayLeaderboard(board) {

  const leaderboard = $("leaderboard");

  if (!leaderboard) return;

  if (!board.length) {

    leaderboard.innerHTML = "<li>No scores yet. Be the first!</li>";

    return;
  }

  leaderboard.innerHTML = board.map((entry, index) => `

    <li class="result-row">

      <span>
        ${index + 1}. ${escapeHtml(entry.player)}
      </span>

      <strong>${entry.score} pts</strong>

    </li>

  `).join("");

}


/* =========================================================
   18. FINAL RESULTS
========================================================= */

function finishGame() {

  hideElement("quiz");

  showElement("results");

  setText("finalScore", `${score} points`);

  const highestTier = answers.reduce(
    (highest, answer) =>
      answer.tierIndex > highest.tierIndex ? answer : highest,
    answers[0]
  );

  const summary = highestTier
    ? `${player}, your highest rarity was ${highestTier.tier}!`
    : `Well played, ${player}!`;

  setText("summary", summary);

  displayBreakdown();

  const board = saveLeaderboard();

  displayLeaderboard(board);

}


/* =========================================================
   19. ANSWER BREAKDOWN
========================================================= */

function displayBreakdown() {

  const breakdown = $("breakdown");

  if (!breakdown) return;

  breakdown.innerHTML = answers.map((answer, index) => {

    const tier = getTier(answer.tierIndex);

    return `

      <div class="result-row">

        <span>

          <strong>${index + 1}. ${escapeHtml(answer.playerAnswer)}</strong>

          <br>

          <small>
            ${escapeHtml(answer.category)}
            · ${escapeHtml(answer.tier)}
          </small>

        </span>

        <strong>
          +${answer.points}
        </strong>

      </div>

    `;

  }).join("");

}


/* =========================================================
   20. PLAY AGAIN
========================================================= */

function playAgain() {

  hideElement("results");

  showElement("setup");

  currentQuestion = 0;

  score = 0;

  answers = [];

  round = [];

  answerLocked = false;

  updateSelectionNote();

}


/* =========================================================
   21. EVENT LISTENERS
========================================================= */

function initialiseGame() {

  // Set up category cards.
  setupCategories();

  // Set up game modes.
  setupModes();

  // Start game.
  const startButton = $("start");

  if (startButton) {
    startButton.addEventListener("click", startGame);
  }

  // Submit answer.
  const submitButton = $("submitAnswer");

  if (submitButton) {
    submitButton.addEventListener("click", submitAnswer);
  }

  // Enter key submits the answer.
  const answerInput = $("answerInput");

  if (answerInput) {

    answerInput.addEventListener("keydown", event => {

      if (event.key === "Enter") {

        event.preventDefault();

        submitAnswer();

      }

    });

  }

  // Next question.
  const nextButton = $("next");

  if (nextButton) {
    nextButton.addEventListener("click", nextQuestion);
  }

  // Play again.
  const againButton = $("again");

  if (againButton) {
    againButton.addEventListener("click", playAgain);
  }

  // Initial UI state.
  hideElement("quiz");
  hideElement("results");

  showElement("setup");

  console.log("Oddly Rare game initialized successfully!");

}


/* =========================================================
   22. START APPLICATION
========================================================= */

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initialiseGame
  );

} else {

  initialiseGame();

}

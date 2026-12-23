
/* ==========================================
   ODDLY RARE
   Game logic, answer recognition and APIs
========================================== */


/* ==========================================
   1. GAME SETTINGS
========================================== */

const QUESTIONS_PER_ROUND = 5;

const RARITIES = [
  { name: "Basic", points: 50 },
  { name: "Uncommon", points: 100 },
  { name: "Hidden Gem", points: 200 },
  { name: "Underground", points: 350 },
  { name: "Cult Classic", points: 550 },
  { name: "Legendary Find", points: 800 },
  { name: "One of One", points: 1200 }
];

const API_URLS = {
  datamuse: "https://api.datamuse.com/words",
  wikidata: "https://www.wikidata.org/w/api.php"
};


/* ==========================================
   2. QUESTION DATABASE

   Every question contains accepted answers.
   Each answer has a rarity tier and aliases.

   Tier numbers:
   0 = Basic
   1 = Uncommon
   2 = Hidden Gem
   3 = Underground
   4 = Cult Classic
   5 = Legendary Find
   6 = One of One
========================================== */

const QUESTION_DATABASE = {

  "Games": [
    {
      prompt: "Name a game beginning with the letter M.",
      answers: [
        { name: "Minecraft", tier: 0 },
        { name: "Mario Kart", tier: 1 },
        { name: "Metal Gear Solid", tier: 2 },
        { name: "Morrowind", tier: 3 },
        { name: "Mouthwashing", tier: 4 },
        { name: "Manhunt", tier: 5 },
        { name: "Moon: Remix RPG Adventure", tier: 6 }
      ]
    },
    {
      prompt: "Name a difficult boss from a video game.",
      answers: [
        { name: "Maliketh", tier: 1 },
        { name: "Malenia", tier: 0 },
        { name: "Orphan of Kos", tier: 2 },
        { name: "Absolute Radiance", tier: 3 },
        { name: "Isshin", tier: 2 },
        { name: "Ludwig", tier: 3 },
        { name: "Sans", tier: 4 }
      ]
    },
    {
      prompt: "Name a video game with a sword as an important weapon.",
      answers: [
        { name: "The Legend of Zelda", tier: 0 },
        { name: "Dark Souls", tier: 1 },
        { name: "Sekiro", tier: 2 },
        { name: "Kingdom Come Deliverance", tier: 3 },
        { name: "Mordhau", tier: 4 },
        { name: "Furi", tier: 5 }
      ]
    },
    {
      prompt: "Name a video game character.",
      answers: [
        { name: "Mario", tier: 0 },
        { name: "Kratos", tier: 1 },
        { name: "Arthur Morgan", tier: 1 },
        { name: "The Knight", tier: 2, aliases: ["Hollow Knight"] },
        { name: "Aloy", tier: 3 },
        { name: "Razputin Aquato", tier: 4 },
        { name: "Goro Majima", tier: 5 }
      ]
    },
    {
      prompt: "Name a game developed by an independent studio.",
      answers: [
        { name: "Stardew Valley", tier: 0 },
        { name: "Celeste", tier: 1 },
        { name: "Undertale", tier: 1 },
        { name: "Fear and Hunger", tier: 3 },
        { name: "Rain World", tier: 3 },
        { name: "Caves of Qud", tier: 5 },
        { name: "La-Mulana", tier: 6 }
      ]
    }
  ],

  "Anime": [
    {
      prompt: "Name an anime beginning with the letter B.",
      answers: [
        { name: "Bleach", tier: 0 },
        { name: "Black Clover", tier: 1 },
        { name: "Berserk", tier: 1 },
        { name: "Baccano", tier: 3, aliases: ["Baccano!"] },
        { name: "Barakamon", tier: 3 },
        { name: "Beck", tier: 4 },
        { name: "Boogiepop Phantom", tier: 5 }
      ]
    },
    {
      prompt: "Name an anime character known for using a sword.",
      answers: [
        { name: "Zoro", tier: 0, aliases: ["Roronoa Zoro"] },
        { name: "Guts", tier: 1 },
        { name: "Kenshin Himura", tier: 2 },
        { name: "Clare", tier: 3 },
        { name: "Hyakkimaru", tier: 4 },
        { name: "Mugen", tier: 3 },
        { name: "Afro Samurai", tier: 5 }
      ]
    },
    {
      prompt: "Name an anime with a medieval or fantasy setting.",
      answers: [
        { name: "Frieren", tier: 0 },
        { name: "Black Clover", tier: 1 },
        { name: "Claymore", tier: 2 },
        { name: "Record of Lodoss War", tier: 3 },
        { name: "Grimgar", tier: 4 },
        { name: "The Twelve Kingdoms", tier: 5 },
        { name: "Guin Saga", tier: 6 }
      ]
    },
    {
      prompt: "Name an anime studio.",
      answers: [
        { name: "Madhouse", tier: 0 },
        { name: "MAPPA", tier: 0 },
        { name: "Bones", tier: 1 },
        { name: "Wit Studio", tier: 1 },
        { name: "Science SARU", tier: 2 },
        { name: "Studio 4°C", tier: 3 },
        { name: "Gainax", tier: 2 }
      ]
    },
    {
      prompt: "Name an anime released before 2000.",
      answers: [
        { name: "Dragon Ball Z", tier: 0 },
        { name: "Cowboy Bebop", tier: 1 },
        { name: "Trigun", tier: 2 },
        { name: "Serial Experiments Lain", tier: 3 },
        { name: "Revolutionary Girl Utena", tier: 4 },
        { name: "Kare Kano", tier: 5 },
        { name: "Key the Metal Idol", tier: 6 }
      ]
    }
  ],

  "Music": [
    {
      prompt: "Name a music genre.",
      answers: [
        { name: "Pop", tier: 0 },
        { name: "Rock", tier: 0 },
        { name: "Jazz", tier: 1 },
        { name: "Shoegaze", tier: 2 },
        { name: "Math Rock", tier: 3 },
        { name: "Dungeon Synth", tier: 5 },
        { name: "Zeuhl", tier: 6 }
      ]
    },
    {
      prompt: "Name a musical instrument.",
      answers: [
        { name: "Guitar", tier: 0 },
        { name: "Piano", tier: 0 },
        { name: "Sitar", tier: 1 },
        { name: "Theremin", tier: 3 },
        { name: "Hurdy Gurdy", tier: 4 },
        { name: "Nyckelharpa", tier: 5 },
        { name: "Glass Armonica", tier: 6 }
      ]
    },
    {
      prompt: "Name a rock band.",
      answers: [
        { name: "Queen", tier: 0 },
        { name: "Nirvana", tier: 0 },
        { name: "Radiohead", tier: 1 },
        { name: "King Crimson", tier: 2 },
        { name: "Can", tier: 3 },
        { name: "Swans", tier: 4 },
        { name: "This Heat", tier: 6 }
      ]
    },
    {
      prompt: "Name a music artist known for electronic music.",
      answers: [
        { name: "Daft Punk", tier: 0 },
        { name: "Deadmau5", tier: 1 },
        { name: "Aphex Twin", tier: 2 },
        { name: "Boards of Canada", tier: 3 },
        { name: "Autechre", tier: 4 },
        { name: "Oneohtrix Point Never", tier: 5 },
        { name: "The Caretaker", tier: 5 }
      ]
    },
    {
      prompt: "Name a music festival.",
      answers: [
        { name: "Tomorrowland", tier: 0 },
        { name: "Coachella", tier: 0 },
        { name: "Glastonbury", tier: 1 },
        { name: "Primavera Sound", tier: 2 },
        { name: "Roadburn", tier: 4 },
        { name: "Unsound", tier: 5 },
        { name: "Le Guess Who", tier: 6 }
      ]
    }
  ],

  "Movies": [
    {
      prompt: "Name a Christopher Nolan movie.",
      answers: [
        { name: "Inception", tier: 0 },
        { name: "Interstellar", tier: 0 },
        { name: "Memento", tier: 1 },
        { name: "The Prestige", tier: 2 },
        { name: "Following", tier: 3 },
        { name: "Insomnia", tier: 4 }
      ]
    },
    {
      prompt: "Name a science-fiction movie.",
      answers: [
        { name: "The Matrix", tier: 0 },
        { name: "Interstellar", tier: 0 },
        { name: "Arrival", tier: 1 },
        { name: "Moon", tier: 2 },
        { name: "Stalker", tier: 3 },
        { name: "Aniara", tier: 5 },
        { name: "La Jetée", tier: 6 }
      ]
    },
    {
      prompt: "Name a Studio Ghibli movie.",
      answers: [
        { name: "Spirited Away", tier: 0 },
        { name: "My Neighbor Totoro", tier: 0 },
        { name: "Princess Mononoke", tier: 1 },
        { name: "Porco Rosso", tier: 2 },
        { name: "Only Yesterday", tier: 3 },
        { name: "Ocean Waves", tier: 4 },
        { name: "The Tale of the Princess Kaguya", tier: 2 }
      ]
    },
    {
      prompt: "Name a horror movie.",
      answers: [
        { name: "The Conjuring", tier: 0 },
        { name: "Hereditary", tier: 1 },
        { name: "The Thing", tier: 1 },
        { name: "Possession", tier: 3 },
        { name: "Tetsuo The Iron Man", tier: 4 },
        { name: "Noroi", tier: 5 },
        { name: "Begotten", tier: 6 }
      ]
    },
    {
      prompt: "Name an animated movie.",
      answers: [
        { name: "Toy Story", tier: 0 },
        { name: "Shrek", tier: 0 },
        { name: "Akira", tier: 1 },
        { name: "Fantastic Planet", tier: 3 },
        { name: "The Red Turtle", tier: 4 },
        { name: "Mind Game", tier: 5 },
        { name: "Angel's Egg", tier: 6 }
      ]
    }
  ],

  "Animals": [
    {
      prompt: "Name an animal beginning with the letter A.",
      answers: [
        { name: "Alligator", tier: 0 },
        { name: "Armadillo", tier: 1 },
        { name: "Axolotl", tier: 2 },
        { name: "Aardvark", tier: 2 },
        { name: "Alpaca", tier: 1 },
        { name: "Aye-aye", tier: 4 },
        { name: "Amami Rabbit", tier: 6 }
      ]
    },
    {
      prompt: "Name an animal that lives in the ocean.",
      answers: [
        { name: "Dolphin", tier: 0 },
        { name: "Shark", tier: 0 },
        { name: "Manta Ray", tier: 1 },
        { name: "Dumbo Octopus", tier: 3 },
        { name: "Leafy Seadragon", tier: 4 },
        { name: "Goblin Shark", tier: 5 },
        { name: "Vampire Squid", tier: 6 }
      ]
    },
    {
      prompt: "Name a poisonous or venomous animal.",
      answers: [
        { name: "King Cobra", tier: 0 },
        { name: "Black Mamba", tier: 1 },
        { name: "Blue Ringed Octopus", tier: 2 },
        { name: "Stonefish", tier: 3 },
        { name: "Cone Snail", tier: 4 },
        { name: "Golden Poison Frog", tier: 5 },
        { name: "Irukandji Jellyfish", tier: 6 }
      ]
    },
    {
      prompt: "Name a flightless bird.",
      answers: [
        { name: "Ostrich", tier: 0 },
        { name: "Penguin", tier: 0 },
        { name: "Emu", tier: 1 },
        { name: "Cassowary", tier: 2 },
        { name: "Kakapo", tier: 3 },
        { name: "Takahe", tier: 4 },
        { name: "Inaccessible Island Rail", tier: 6 }
      ]
    },
    {
      prompt: "Name an unusual mammal.",
      answers: [
        { name: "Platypus", tier: 0 },
        { name: "Sloth", tier: 1 },
        { name: "Fossa", tier: 3 },
        { name: "Pangolin", tier: 2 },
        { name: "Saiga", tier: 4 },
        { name: "Binturong", tier: 5 },
        { name: "Solenodon", tier: 6 }
      ]
    }
  ],

  "Internet culture": [
    {
      prompt: "Name an internet meme.",
      answers: [
        { name: "Doge", tier: 0 },
        { name: "Rickroll", tier: 0 },
        { name: "Nyan Cat", tier: 1 },
        { name: "Loss", tier: 2 },
        { name: "Trollface", tier: 1 },
        { name: "Bad Luck Brian", tier: 3 },
        { name: "Dancing Baby", tier: 5 }
      ]
    },
    {
      prompt: "Name a social media platform.",
      answers: [
        { name: "Instagram", tier: 0 },
        { name: "TikTok", tier: 0 },
        { name: "Reddit", tier: 1 },
        { name: "Tumblr", tier: 2 },
        { name: "Mastodon", tier: 3 },
        { name: "Lemmy", tier: 4 },
        { name: "SpaceHey", tier: 6 }
      ]
    },
    {
      prompt: "Name an internet personality.",
      answers: [
        { name: "MrBeast", tier: 0 },
        { name: "PewDiePie", tier: 0 },
        { name: "Dream", tier: 1 },
        { name: "Jerma985", tier: 3 },
        { name: "Tom Scott", tier: 2 },
        { name: "Vinesauce", tier: 4 },
        { name: "James Rolfe", tier: 5 }
      ]
    },
    {
      prompt: "Name an internet video format.",
      answers: [
        { name: "Reaction Video", tier: 0 },
        { name: "Tutorial", tier: 0 },
        { name: "Vlog", tier: 1 },
        { name: "Creepypasta", tier: 2 },
        { name: "Screamer", tier: 3 },
        { name: "Machinima", tier: 4 },
        { name: "Webseries", tier: 5 }
      ]
    },
    {
      prompt: "Name an old internet website.",
      answers: [
        { name: "YouTube", tier: 0 },
        { name: "MySpace", tier: 1 },
        { name: "Newgrounds", tier: 2 },
        { name: "Albino Blacksheep", tier: 4 },
        { name: "GeoCities", tier: 3 },
        { name: "Homestar Runner", tier: 4 },
        { name: "YTMND", tier: 6 }
      ]
    }
  ],

  "Sports": [
    {
      prompt: "Name a football club.",
      answers: [
        { name: "Real Madrid", tier: 0 },
        { name: "Barcelona", tier: 0 },
        { name: "Manchester United", tier: 1 },
        { name: "Borussia Dortmund", tier: 2 },
        { name: "Ajax", tier: 2 },
        { name: "Boca Juniors", tier: 3 },
        { name: "St Pauli", tier: 5 }
      ]
    },
    {
      prompt: "Name a combat sport.",
      answers: [
        { name: "Boxing", tier: 0 },
        { name: "Wrestling", tier: 0 },
        { name: "Judo", tier: 1 },
        { name: "Sambo", tier: 2 },
        { name: "Pankration", tier: 4 },
        { name: "Savate", tier: 3 },
        { name: "Bokator", tier: 6 }
      ]
    },
    {
      prompt: "Name a cricket player.",
      answers: [
        { name: "Virat Kohli", tier: 0 },
        { name: "MS Dhoni", tier: 0 },
        { name: "Sachin Tendulkar", tier: 1 },
        { name: "Brian Lara", tier: 2 },
        { name: "Muttiah Muralitharan", tier: 3 },
        { name: "Jonty Rhodes", tier: 4 },
        { name: "Wilfred Rhodes", tier: 6 }
      ]
    },
    {
      prompt: "Name an Olympic sport.",
      answers: [
        { name: "Swimming", tier: 0 },
        { name: "Athletics", tier: 0 },
        { name: "Fencing", tier: 1 },
        { name: "Modern Pentathlon", tier: 3 },
        { name: "Sport Climbing", tier: 2 },
        { name: "Race Walking", tier: 4 },
        { name: "Artistic Swimming", tier: 3 }
      ]
    },
    {
      prompt: "Name a motorsport racing series.",
      answers: [
        { name: "Formula One", tier: 0 },
        { name: "MotoGP", tier: 1 },
        { name: "NASCAR", tier: 1 },
        { name: "WRC", tier: 2 },
        { name: "Super GT", tier: 3 },
        { name: "DTM", tier: 4 },
        { name: "Isle of Man TT", tier: 5 }
      ]
    }
  ],

  "Hobbies": [
    {
      prompt: "Name a hobby involving collecting things.",
      answers: [
        { name: "Coin Collecting", tier: 0 },
        { name: "Stamp Collecting", tier: 1 },
        { name: "Vinyl Collecting", tier: 1 },
        { name: "Mineral Collecting", tier: 3 },
        { name: "Antiquarian Book Collecting", tier: 4 },
        { name: "Insect Collecting", tier: 4 },
        { name: "Fossil Collecting", tier: 5 }
      ]
    },
    {
      prompt: "Name a creative hobby.",
      answers: [
        { name: "Drawing", tier: 0 },
        { name: "Photography", tier: 0 },
        { name: "Pottery", tier: 1 },
        { name: "Bookbinding", tier: 3 },
        { name: "Linocut Printing", tier: 4 },
        { name: "Taxidermy", tier: 5 },
        { name: "Intaglio Printing", tier: 6 }
      ]
    },
    {
      prompt: "Name a tabletop game.",
      answers: [
        { name: "Chess", tier: 0 },
        { name: "Monopoly", tier: 0 },
        { name: "Dungeons and Dragons", tier: 1, aliases: ["D&D", "Dungeons & Dragons"] },
        { name: "Warhammer 40,000", tier: 2, aliases: ["Warhammer 40k"] },
        { name: "Go", tier: 1 },
        { name: "Root", tier: 3 },
        { name: "Twilight Imperium", tier: 5 }
      ]
    },
    {
      prompt: "Name a hobby involving the outdoors.",
      answers: [
        { name: "Hiking", tier: 0 },
        { name: "Camping", tier: 0 },
        { name: "Birdwatching", tier: 1 },
        { name: "Foraging", tier: 2 },
        { name: "Geocaching", tier: 3 },
        { name: "Orienteering", tier: 4 },
        { name: "Rockhounding", tier: 5 }
      ]
    },
    {
      prompt: "Name a type of craft.",
      answers: [
        { name: "Knitting", tier: 0 },
        { name: "Crochet", tier: 1 },
        { name: "Origami", tier: 1 },
        { name: "Macrame", tier: 2 },
        { name: "Marquetry", tier: 4 },
        { name: "Enameling", tier: 4 },
        { name: "Scrimshaw", tier: 6 }
      ]
    }
  ],

  "Food & drink": [
    {
      prompt: "Name a type of bread.",
      answers: [
        { name: "White Bread", tier: 0 },
        { name: "Baguette", tier: 0, aliases: ["French bread"] },
        { name: "Naan", tier: 1 },
        { name: "Sourdough", tier: 1 },
        { name: "Brioche", tier: 2 },
        { name: "Focaccia", tier: 2 },
        { name: "Injera", tier: 3 },
        { name: "Lefse", tier: 4 },
        { name: "Wheat Bread", tier: 1, aliases: ["Whole Wheat Bread", "Brown Bread"] },
        { name: "Rye Bread", tier: 2 },
        { name: "Pita Bread", tier: 1, aliases: ["Pita"] },
        { name: "Multigrain Bread", tier: 2 },
        { name: "Cornbread", tier: 2 },
        { name: "Challah", tier: 3 },
        { name: "Pumpernickel", tier: 4 }
      ]
    },
    {
      prompt: "Name an Indian dish.",
      answers: [
        { name: "Butter Chicken", tier: 0 },
        { name: "Biryani", tier: 0 },
        { name: "Dosa", tier: 1 },
        { name: "Misal Pav", tier: 2 },
        { name: "Pakhala", tier: 4 },
        { name: "Litti Chokha", tier: 3 },
        { name: "Undhiyu", tier: 4 },
        { name: "Bebinca", tier: 5 }
      ]
    },
    {
      prompt: "Name a type of cheese.",
      answers: [
        { name: "Cheddar", tier: 0 },
        { name: "Mozzarella", tier: 0 },
        { name: "Brie", tier: 1 },
        { name: "Gouda", tier: 1 },
        { name: "Roquefort", tier: 2 },
        { name: "Époisses", tier: 4 },
        { name: "Casu Marzu", tier: 6 }
      ]
    },
    {
      prompt: "Name a type of noodle.",
      answers: [
        { name: "Ramen", tier: 0 },
        { name: "Spaghetti", tier: 0 },
        { name: "Udon", tier: 1 },
        { name: "Soba", tier: 2 },
        { name: "Glass Noodles", tier: 2 },
        { name: "Shirataki", tier: 3 },
        { name: "Kalguksu", tier: 4 }
      ]
    },
    {
      prompt: "Name a drink that is not a soft drink.",
      answers: [
        { name: "Coffee", tier: 0 },
        { name: "Tea", tier: 0 },
        { name: "Kombucha", tier: 2 },
        { name: "Matcha", tier: 1 },
        { name: "Horchata", tier: 3 },
        { name: "Kvass", tier: 4 },
        { name: "Salep", tier: 6 }
      ]
    }
  ]
};


/* ==========================================
   3. GAME STATE
========================================== */

let selectedCategory = "Games";
let gameMode = "selected";

let currentQuestions = [];
let currentQuestionIndex = 0;
let currentScore = 0;

let answered = false;
let pendingOriginalAnswer = "";

let scoreBreakdown = [];


/* ==========================================
   4. HTML ELEMENTS
========================================== */

const screens = {
  setup: document.getElementById("setup"),
  quiz: document.getElementById("quiz"),
  results: document.getElementById("results")
};

const categoryCards = document.querySelectorAll(".category-card");

const selectionNote = document.getElementById("selectionNote");
const nicknameInput = document.getElementById("nickname");

const startButton = document.getElementById("start");

const selectedModeButton = document.getElementById("selectedMode");
const mysteryModeButton = document.getElementById("mysteryMode");

const categoryTitle = document.getElementById("cat");
const progressText = document.getElementById("progress");
const scoreText = document.getElementById("runningScore");
const progressBar = document.getElementById("bar");

const questionPrompt = document.getElementById("prompt");
const answerInput = document.getElementById("answerInput");
const answerForm = document.getElementById("answerForm");
const submitButton = document.getElementById("submitAnswer");

const feedback = document.getElementById("feedback");

const suggestionArea = document.getElementById("suggestionArea");
const suggestionsContainer = document.getElementById("suggestions");
const submitUnknownButton = document.getElementById("submitUnknown");

const rewardReveal = document.getElementById("rewardReveal");
const revealedTier = document.getElementById("revealedTier");
const earnedPoints = document.getElementById("earnedPoints");

const nextButton = document.getElementById("next");

const finalScore = document.getElementById("finalScore");
const summary = document.getElementById("summary");
const breakdown = document.getElementById("breakdown");

const againButton = document.getElementById("again");
const leaderboard = document.getElementById("leaderboard");


/* ==========================================
   5. GENERAL HELPERS
========================================== */

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]/g, "");
}

function shuffle(array) {
  const copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }

  return copy;
}

function showScreen(screenName) {
  Object.values(screens).forEach(screen => {
    screen.classList.remove("active");
  });

  screens[screenName].classList.add("active");
}

function setFeedback(message, type = "") {
  feedback.textContent = message;
  feedback.className = "feedback " + type;
}

function getCurrentQuestion() {
  return currentQuestions[currentQuestionIndex];
}

function getAllAcceptedAnswers(question) {
  return question.answers.flatMap(answer => [
    {
      text: answer.name,
      answer
    },
    ...(answer.aliases || []).map(alias => ({
      text: alias,
      answer
    }))
  ]);
}


/* ==========================================
   6. SPELLING CORRECTION

   Uses Levenshtein distance.
   It compares the player's answer with
   accepted answers for the current question.
========================================== */

function levenshtein(a, b) {
  const matrix = [];

  for (let i = 0; i <= b.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= a.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      const cost = a[j - 1] === b[i - 1] ? 0 : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[b.length][a.length];
}

function findSpellingCorrection(input, question) {
  const userAnswer = normalize(input);

  if (!userAnswer || userAnswer.length < 3) {
    return null;
  }

  const candidates = getAllAcceptedAnswers(question);

  let bestMatch = null;
  let bestScore = 0;
  let secondBestScore = 0;

  for (const candidate of candidates) {
    const target = normalize(candidate.text);

    if (!target) continue;

    const distance = levenshtein(userAnswer, target);

    const similarity =
      1 - distance / Math.max(userAnswer.length, target.length);

    if (similarity > bestScore) {
      secondBestScore = bestScore;
      bestScore = similarity;
      bestMatch = candidate;
    } else if (similarity > secondBestScore) {
      secondBestScore = similarity;
    }
  }

  // Only correct when the match is sufficiently strong
  // and clearly better than the second-best match.

  if (
    bestMatch &&
    bestScore >= 0.78 &&
    bestScore - secondBestScore >= 0.04
  ) {
    return bestMatch;
  }

  return null;
}


/* ==========================================
   7. ANSWER MATCHING
========================================== */

function findAnswer(input, question) {
  const normalizedInput = normalize(input);

  const acceptedAnswers = getAllAcceptedAnswers(question);

  // First: exact match

  const exactMatch = acceptedAnswers.find(candidate =>
    normalize(candidate.text) === normalizedInput
  );

  if (exactMatch) {
    return {
      answer: exactMatch.answer,
      corrected: false
    };
  }

  // Second: automatic spelling correction

  const correction = findSpellingCorrection(input, question);

  if (correction) {
    return {
      answer: correction.answer,
      corrected: true,
      correctedText: correction.text
    };
  }

  return null;
}


/* ==========================================
   8. API ONE — DATAMUSE

   Searches for words resembling the input.

   Example:
   baget -> baguette

   It does NOT decide whether an answer
   is correct for our question.
========================================== */

async function searchDatamuse(word) {
  const url = new URL(API_URLS.datamuse);

  url.searchParams.set("sp", word);
  url.searchParams.set("max", "8");

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("Datamuse request failed");
    }

    const data = await response.json();

    return data.map(item => item.word);

  } catch (error) {
    console.warn("Datamuse unavailable:", error);
    return [];
  }
}


/* ==========================================
   9. API TWO — WIKIDATA

   Searches for real-world entities,
   names, games, animals, characters etc.
========================================== */

async function searchWikidata(word) {
  const url = new URL(API_URLS.wikidata);

  url.searchParams.set("action", "wbsearchentities");
  url.searchParams.set("search", word);
  url.searchParams.set("language", "en");
  url.searchParams.set("format", "json");
  url.searchParams.set("origin", "*");
  url.searchParams.set("limit", "8");

  try {
    const response = await fetch(url.toString());

    if (!response.ok) {
      throw new Error("Wikidata request failed");
    }

    const data = await response.json();

    return (data.search || []).map(item => item.label);

  } catch (error) {
    console.warn("Wikidata unavailable:", error);
    return [];
  }
}


/* ==========================================
   10. UNKNOWN ANSWER SUGGESTIONS

   We ask both APIs for suggestions.

   If an API suggestion matches an accepted
   answer, we can safely use that answer.

   Otherwise, we show it as an unverified
   suggestion for possible future review.
========================================== */

async function getSuggestions(input, question) {
  const results = await Promise.all([
    searchDatamuse(input),
    searchWikidata(input)
  ]);

  const apiWords = [...new Set(results.flat())];

  const acceptedAnswers = getAllAcceptedAnswers(question);

  const suggestions = [];

  for (const word of apiWords) {
    const normalizedWord = normalize(word);

    if (!normalizedWord) continue;

    const acceptedMatch = acceptedAnswers.find(candidate =>
      normalize(candidate.text) === normalizedWord
    );

    const suggestion = acceptedMatch
      ? acceptedMatch.text
      : word;

    if (
      !suggestions.some(item =>
        normalize(item.text) === normalize(suggestion)
      )
    ) {
      suggestions.push({
        text: suggestion,
        verified: Boolean(acceptedMatch)
      });
    }

    if (suggestions.length >= 6) break;
  }

  return suggestions;
}


/* ==========================================
   11. PENDING ANSWERS

   Unknown answers are saved locally.

   This is NOT a global database.
   Each browser stores its own submissions.
========================================== */

function savePendingAnswer(answer, question) {
  const storageKey = "oddlyRarePendingAnswers";

  let pending = [];

  try {
    pending = JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch {
    pending = [];
  }

  const normalizedAnswer = normalize(answer);

  const alreadyExists = pending.some(item =>
    normalize(item.answer) === normalizedAnswer &&
    item.prompt === question.prompt
  );

  if (!alreadyExists) {
    pending.push({
      answer: answer,
      prompt: question.prompt,
      category: selectedCategory,
      submittedAt: new Date().toISOString(),
      status: "Awaiting review"
    });
  }

  localStorage.setItem(storageKey, JSON.stringify(pending));
}


/* ==========================================
   12. CATEGORY AND MODE SELECTION
========================================== */

categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    categoryCards.forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    selectedCategory = card.dataset.category;

    selectionNote.textContent = selectedCategory;
  });
});

selectedModeButton.addEventListener("click", () => {
  gameMode = "selected";

  selectedModeButton.classList.add("selected");
  mysteryModeButton.classList.remove("selected");
});

mysteryModeButton.addEventListener("click", () => {
  gameMode = "mystery";

  mysteryModeButton.classList.add("selected");
  selectedModeButton.classList.remove("selected");
});


/* ==========================================
   13. START GAME
========================================== */

startButton.addEventListener("click", startGame);

function startGame() {
  let category = selectedCategory;

  if (gameMode === "mystery") {
    const categories = Object.keys(QUESTION_DATABASE);

    category = categories[
      Math.floor(Math.random() * categories.length)
    ];
  }

  const availableQuestions = QUESTION_DATABASE[category];

  if (!availableQuestions || availableQuestions.length < QUESTIONS_PER_ROUND) {
    alert("Not enough questions available for this category.");
    return;
  }

  selectedCategory = category;

  currentQuestions = shuffle(availableQuestions)
    .slice(0, QUESTIONS_PER_ROUND);

  currentQuestionIndex = 0;
  currentScore = 0;
  scoreBreakdown = [];

  scoreText.textContent = "0";
  categoryTitle.textContent = selectedCategory;

  showScreen("quiz");

  displayQuestion();
}


/* ==========================================
   14. DISPLAY QUESTION
========================================== */

function displayQuestion() {
  const question = getCurrentQuestion();

  answered = false;
  pendingOriginalAnswer = "";

  progressText.textContent =
    `QUESTION ${currentQuestionIndex + 1} / ${QUESTIONS_PER_ROUND}`;

  progressBar.style.width =
    `${((currentQuestionIndex + 1) / QUESTIONS_PER_ROUND) * 100}%`;

  questionPrompt.textContent = question.prompt;

  answerInput.value = "";
  answerInput.disabled = false;

  submitButton.disabled = false;
  submitButton.classList.remove("hidden");

  answerForm.classList.remove("hidden");

  feedback.textContent = "";
  feedback.className = "feedback";

  suggestionArea.classList.add("hidden");
  suggestionsContainer.innerHTML = "";

  rewardReveal.classList.add("hidden");
  nextButton.classList.add("hidden");

  submitUnknownButton.classList.remove("hidden");

  answerInput.focus();
}


/* ==========================================
   15. SUBMIT ANSWER
========================================== */

answerForm.addEventListener("submit", async event => {
  event.preventDefault();

  if (answered) return;

  const input = answerInput.value.trim();

  if (!input) {
    setFeedback("Please enter an answer.", "error");
    return;
  }

  await processAnswer(input);
});


async function processAnswer(input) {
  const question = getCurrentQuestion();

  const match = findAnswer(input, question);

  // A correct answer was found

  if (match) {
    const answer = match.answer;

    if (match.corrected) {
      setFeedback(
        `Spelling corrected to "${match.correctedText}".`,
        "success"
      );
    } else {
      setFeedback("Answer recognised!", "success");
    }

    revealAnswer(answer);
    return;
  }

  // No local match: search APIs

  answered = true;

  pendingOriginalAnswer = input;

  answerInput.disabled = true;
  submitButton.disabled = true;

  setFeedback(
    "Checking for possible answers...",
    ""
  );

  suggestionArea.classList.remove("hidden");

  suggestionsContainer.innerHTML =
    "<span>Searching for suggestions...</span>";

  const suggestions = await getSuggestions(input, question);

  suggestionsContainer.innerHTML = "";

  if (suggestions.length === 0) {
    suggestionsContainer.innerHTML =
      "<span>No suggestions found. You can still submit your answer for review.</span>";
  }

  suggestions.forEach(suggestion => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "suggestion-button";
    button.textContent = suggestion.text;

    if (suggestion.verified) {
      button.textContent += " ✓";
    }

    button.addEventListener("click", () => {
      if (suggestion.verified) {
        const verifiedMatch = findAnswer(
          suggestion.text,
          question
        );

        if (verifiedMatch) {
          revealAnswer(verifiedMatch.answer);
          setFeedback(
            `Matched accepted answer: ${suggestion.text}`,
            "success"
          );
          return;
        }
      }

      savePendingAnswer(suggestion.text, question);

      setFeedback(
        `"${suggestion.text}" saved for review. No points awarded.`,
        ""
      );

      suggestionArea.classList.add("hidden");
      nextButton.classList.remove("hidden");
      submitUnknownButton.classList.add("hidden");
    });

    suggestionsContainer.appendChild(button);
  });

  setFeedback(
    "We couldn't verify that answer. Check the suggestions or submit it for review.",
    ""
  );

  submitButton.classList.add("hidden");
  answerForm.classList.remove("hidden");

  answerInput.disabled = false;
}


/* ==========================================
   16. SUBMIT UNKNOWN ANSWER
========================================== */

submitUnknownButton.addEventListener("click", () => {
  if (!pendingOriginalAnswer) return;

  savePendingAnswer(
    pendingOriginalAnswer,
    getCurrentQuestion()
  );

  setFeedback(
    "Your answer has been saved for review. No points awarded yet.",
    ""
  );

  suggestionArea.classList.add("hidden");
  answerForm.classList.add("hidden");

  nextButton.classList.remove("hidden");
});


/* ==========================================
   17. REVEAL RARITY
========================================== */

function revealAnswer(answer) {
  answered = true;

  const rarity = RARITIES[answer.tier];

  currentScore += rarity.points;

  scoreText.textContent = currentScore;

  revealedTier.textContent = rarity.name;

  earnedPoints.textContent =
    `+${rarity.points} POINTS`;

  rewardReveal.classList.remove("hidden");

  answerInput.disabled = true;
  submitButton.disabled = true;

  nextButton.classList.remove("hidden");

  answerForm.classList.add("hidden");
  suggestionArea.classList.add("hidden");

  scoreBreakdown.push({
    answer: answer.name,
    rarity: rarity.name,
    points: rarity.points
  });
}


/* ==========================================
   18. NEXT QUESTION
========================================== */

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < QUESTIONS_PER_ROUND) {
    displayQuestion();
  } else {
    finishGame();
  }
});


/* ==========================================
   19. FINISH GAME
========================================== */

function finishGame() {
  showScreen("results");

  finalScore.textContent = currentScore;

  const playerName =
    nicknameInput.value.trim() || "Anonymous";

  summary.textContent =
    `${playerName}, your ${selectedCategory} discovery run is complete!`;

  breakdown.innerHTML = "";

  scoreBreakdown.forEach(item => {
    const row = document.createElement("div");

    row.className = "breakdown-item";

    const name = document.createElement("span");
    name.textContent = item.answer;

    const points = document.createElement("span");
    points.textContent =
      `${item.rarity} · ${item.points} pts`;

    row.appendChild(name);
    row.appendChild(points);

    breakdown.appendChild(row);
  });

  saveLeaderboard(playerName, currentScore);

  displayLeaderboard();
}


/* ==========================================
   20. LOCAL LEADERBOARD
========================================== */

function saveLeaderboard(name, score) {
  const key = "oddlyRareLeaderboard";

  let scores = [];

  try {
    scores = JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    scores = [];
  }

  scores.push({
    name: name,
    score: score,
    category: selectedCategory,
    date: new Date().toISOString()
  });

  scores.sort((a, b) => b.score - a.score);

  scores = scores.slice(0, 10);

  localStorage.setItem(key, JSON.stringify(scores));
}


function displayLeaderboard() {
  const key = "oddlyRareLeaderboard";

  let scores = [];

  try {
    scores = JSON.parse(localStorage.getItem(key)) || [];
  } catch {
    scores = [];
  }

  leaderboard.innerHTML = "";

  if (scores.length === 0) {
    leaderboard.innerHTML =
      '<p class="leaderboard-empty">No discoveries yet. Be the first!</p>';

    return;
  }

  scores.forEach((item, index) => {
    const row = document.createElement("div");

    row.className = "leaderboard-row";

    const position = document.createElement("span");
    position.textContent = `#${index + 1} ${item.name}`;

    const score = document.createElement("strong");
    score.textContent = `${item.score} pts`;

    row.appendChild(position);
    row.appendChild(score);

    leaderboard.appendChild(row);
  });
}


/* ==========================================
   21. PLAY AGAIN
========================================== */

againButton.addEventListener("click", () => {
  showScreen("setup");
});


/* ==========================================
   22. INITIALISE GAME
========================================== */

displayLeaderboard();

console.log("Oddly Rare loaded successfully.");
console.log("Categories:", Object.keys(QUESTION_DATABASE));
console.log("Datamuse API:", API_URLS.datamuse);
console.log("Wikidata API:", API_URLS.wikidata);

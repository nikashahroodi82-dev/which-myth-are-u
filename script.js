"use strict";

// =====================================
// اطلاعات شش شخصیت اسطوره‌ای
// =====================================

const characters = {
  simorgh: {
    name: "سیمرغ",
    image: "simorgh",
    tagline: "نماد خرد، دانایی و راهنمایی",
    description: "تو شخصیتی عمیق، آگاه و حمایتگری داری. معمولاً قبل از تصمیم‌گیری به جوانب مختلف فکر می‌کنی و دوست داری به اطرافیانت کمک کنی مسیر خودشان را پیدا کنند. آرامش و خرد از ویژگی‌های برجسته تو هستند.",
    traits: ["خردمند", "صبور", "حمایتگر", "آگاه", "دوراندیش"]
  },

  rakhsh: {
    name: "رخش",
    image: "rakhsh",
    tagline: "نماد وفاداری، شجاعت و استواری",
    description: "تو قابل اعتماد و بااراده‌ای. وقتی به کسی یا چیزی اهمیت می‌دهی، پای آن می‌ایستی. در موقعیت‌های سخت تلاش می‌کنی قوی بمانی و برای رسیدن به هدفت از تلاش دست نمی‌کشی.",
    traits: ["وفادار", "شجاع", "پرانرژی", "استوار", "قابل اعتماد"]
  },

  div: {
    name: "دیو",
    image: "div",
    tagline: "نماد قدرت، استقلال و سرکشی",
    description: "تو شخصیتی مستقل و نترس داری. دوست نداری همیشه طبق انتظار دیگران رفتار کنی و ترجیح می‌دهی راه خودت را پیدا کنی. انرژی زیادی داری و از به چالش کشیدن محدودیت‌ها نمی‌ترسی.",
    traits: ["مستقل", "جسور", "قدرتمند", "مصمم", "غیرقابل پیش‌بینی"]
  },

  homa: {
    name: "هما",
    image: "homa",
    tagline: "نماد امید، خوش‌اقبالی و بزرگواری",
    description: "تو نگاهی امیدوارانه به زندگی داری و می‌توانی در روزهای سخت هم جنبه‌های روشن ماجرا را ببینی. برای مهربانی و آرامش ارزش قائلی و دوست داری اطرافیانت هم احساس خوبی داشته باشند.",
    traits: ["امیدوار", "مهربان", "بزرگوار", "خوش‌بین", "آرام"]
  },

  pari: {
    name: "پری",
    image: "pari",
    tagline: "نماد خیال، زیبایی و خلاقیت",
    description: "تو ذهنی خیال‌پرداز و خلاق داری. جزئیات کوچک را می‌بینی و از هنر، زیبایی و تجربه‌های تازه لذت می‌بری. احساسات و تخیلت بخش مهمی از دنیای درونی تو هستند.",
    traits: ["خلاق", "خیال‌پرداز", "ظریف‌بین", "هنردوست", "احساساتی"]
  },

  phoenix: {
    name: "ققنوس",
    image: "phoenix",
    tagline: "نماد دگرگونی، امید و دوباره برخاستن",
    description: "تو توانایی شروع دوباره و سازگار شدن با تغییرات را در خودت داری. حتی وقتی مسیر دشوار می‌شود، به آینده فکر می‌کنی و برای ساختن نسخه تازه‌ای از خودت انگیزه پیدا می‌کنی.",
    traits: ["تاب‌آور", "مصمم", "امیدوار", "پرتلاش", "تغییرپذیر"]
  }
};


// =====================================
// تصاویر SVG داخلی
// =====================================

const mythArtwork = {
  simorgh: {
    symbol: "𓅃",
    color: "#A8A17D",
    bg: "#EAE6D8"
  },
  rakhsh: {
    symbol: "♞",
    color: "#778797",
    bg: "#E5E8E8"
  },
  div: {
    symbol: "♟",
    color: "#45546A",
    bg: "#DCE1E8"
  },
  homa: {
    symbol: "𓅂",
    color: "#B69A68",
    bg: "#F0E8D8"
  },
  pari: {
    symbol: "✧",
    color: "#A88EAE",
    bg: "#EFE6EF"
  },
  phoenix: {
    symbol: "♨",
    color: "#BA7954",
    bg: "#F0E1D4"
  }
};

function createMythImage(id) {
  const art = mythArtwork[id];
  const character = characters[id];

  if (!art || !character) return "";

  const svg = 
    <svg xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 600 600">

      <rect width="600" height="600"
        rx="32" fill="${art.bg}"/>

      <circle cx="300" cy="260" r="190"
        fill="none"
        stroke="${art.color}"
        stroke-width="2"
        opacity=".4"/>

      <circle cx="300" cy="260" r="155"
        fill="${art.color}"
        opacity=".12"/>

      <circle cx="300" cy="260" r="125"
        fill="none"
        stroke="${art.color}"
        stroke-width="2"/>

      <text x="300" y="330"
        text-anchor="middle"
        font-size="190"
        fill="${art.color}"
        font-family="serif">${art.symbol}</text>

      <text x="300" y="510"
        text-anchor="middle"
        font-size="42"
        fill="#263449"
        font-family="serif">${character.name}</text>

    </svg>
  ;

  return "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(svg);
}


// =====================================
// ۱۵ سؤال شخصیت‌شناسی
// =====================================
const questions = [
  {
    text: "وقتی با یک چالش بزرگ روبه‌رو می‌شی، اولین واکنشت چیه؟",
    answers: [
      ["اول خوب فکر می‌کنم و راه درست رو پیدا می‌کنم.", "simorgh"],
      ["با شجاعت وارد عمل می‌شم.", "rakhsh"],
      ["مستقیم باهاش روبه‌رو می‌شم و عقب نمی‌کشم.", "div"],
      ["سعی می‌کنم امیدم رو حفظ کنم.", "homa"],
      ["از زاویه‌ای متفاوت به مسئله نگاه می‌کنم.", "pari"],
      ["خودم رو با شرایط تازه وفق می‌دم و دوباره شروع می‌کنم.", "phoenix"]
    ]
  },
  {
    text: "کدوم ویژگی برات از همه مهم‌تره؟",
    answers: [
      ["دانایی و خرد", "simorgh"],
      ["وفاداری و تعهد", "rakhsh"],
      ["آزادی و استقلال", "div"],
      ["مهربانی و امید", "homa"],
      ["خلاقیت و تخیل", "pari"],
      ["قدرت شروع دوباره", "phoenix"]
    ]
  },
  {
    text: "دوست داری دیگران تو رو با چه چیزی به یاد بیارن؟",
    answers: [
      ["با راهنمایی‌ها و حرف‌های عاقلانه‌ام", "simorgh"],
      ["با اینکه همیشه می‌شه روم حساب کرد", "rakhsh"],
      ["با اینکه هیچ‌وقت شبیه بقیه نبودم", "div"],
      ["با انرژی مثبت و مهربونی‌ام", "homa"],
      ["با ایده‌ها و دنیای متفاوت ذهنم", "pari"],
      ["با اینکه بعد از هر تغییر قوی‌تر شدم", "phoenix"]
    ]
  },
  {
    text: "اگر می‌تونستی یک قدرت ویژه داشته باشی، کدوم رو انتخاب می‌کردی؟",
    answers: [
      ["دیدن حقیقت پشت اتفاقات", "simorgh"],
      ["قدرت و سرعت بی‌نظیر", "rakhsh"],
      ["قدرتی که هیچ مانعی جلوم نباشه", "div"],
      ["پخش کردن امید و خوش‌شانسی", "homa"],
      ["ساختن دنیاهای خیالی", "pari"],
      ["توانایی تولد دوباره و تغییر شکل", "phoenix"]
    ]
  },
  {
    text: "در یک گروه معمولاً چه نقشی داری؟",
    answers: [
      ["کسی که به بقیه مشورت می‌ده", "simorgh"],
      ["کسی که پشت بقیه می‌ایسته", "rakhsh"],
      ["کسی که مسیر خودش رو می‌ره", "div"],
      ["کسی که جو گروه رو بهتر می‌کنه", "homa"],
      ["کسی که ایده‌های تازه می‌ده", "pari"],
      ["کسی که در شرایط جدید خودش رو پیدا می‌کنه", "phoenix"]
    ]
  },
  {
    text: "کدوم فضا بیشتر به دنیای تو شبیهه؟",
    answers: [
      ["کتابخانه‌ای آرام در دل کوهستان", "simorgh"],
      ["دشت‌های باز و مسیرهای پرماجرا", "rakhsh"],
      ["قلعه‌ای اسرارآمیز و دور از دسترس", "div"],
      ["باغی روشن و پر از شکوفه", "homa"],
      ["جنگلی جادویی و پر از نورهای رنگی", "pari"],
      ["آسمانی پر از نور و شعله‌های طلایی", "phoenix"]
    ]
  },
  {
    text: "وقتی یکی از نزدیکانت به کمک نیاز داره، چه کار می‌کنی؟",
    answers: [
      ["با دقت گوش می‌دم و راهنمایی می‌کنم.", "simorgh"],
      ["تا جایی که بتونم کنارش می‌مونم.", "rakhsh"],
      ["کمکش می‌کنم روی پای خودش بایسته.", "div"],
      ["بهش امید و دلگرمی می‌دم.", "homa"],
      ["سعی می‌کنم با یک راه خلاقانه خوشحالش کنم.", "pari"],
      ["بهش یادآوری می‌کنم که می‌تونه دوباره شروع کنه.", "phoenix"]
    ]
  },
  {
    text: "کدوم جمله رو بیشتر دوست داری؟",
    answers: [
      ["خرد، چراغ راه انسان است.", "simorgh"],
      ["وفاداری در روزهای سخت معنا پیدا می‌کند.", "rakhsh"],
      ["برای متفاوت بودن اجازه نمی‌گیرم.", "div"],
      ["همیشه می‌توان نوری پیدا کرد.", "homa"],
      ["خیال، آغاز هر آفرینش است.", "pari"],
      ["پایان هر فصل می‌تواند آغاز فصل تازه‌ای باشد.", "phoenix"]
    ]
  },
  {
    text: "اگر قرار بود سفری طولانی بری، چه چیزی رو با خودت می‌بردی؟",
    answers: [
      ["یک کتاب پر از دانستنی", "simorgh"],
      ["یک همراه قابل اعتماد", "rakhsh"],
      ["نقشه‌ای برای کشف مسیرهای ناشناخته", "div"],
      ["امید به اتفاق‌های خوب", "homa"],
      ["دفتر طراحی و خیال‌پردازی", "pari"],
      ["انگیزه‌ای برای تجربه دوباره", "phoenix"]
    ]
  },
  {
    text: "کدوم عنصر بیشتر به حال‌وهوات نزدیکه؟",
    answers: [
      ["آسمان و باد", "simorgh"],
      ["خاک و زمین", "rakhsh"],
      ["سنگ و کوه", "div"],
      ["نور و آفتاب", "homa"],
      ["آب و نسیم", "pari"],
      ["آتش و شعله", "phoenix"]
    ]
  },
  {
    text: "وقتی برنامه‌هات طبق انتظار پیش نمی‌رن، چه می‌کنی؟",
answers: [
      ["دوباره شرایط رو بررسی می‌کنم.", "simorgh"],
      ["با پشتکار ادامه می‌دم.", "rakhsh"],
      ["یک راه کاملاً متفاوت انتخاب می‌کنم.", "div"],
      ["آرامشم رو حفظ می‌کنم و امیدوار می‌مونم.", "homa"],
      ["از فرصت پیش‌اومده ایده تازه می‌سازم.", "pari"],
      ["از نو برنامه‌ریزی می‌کنم.", "phoenix"]
    ]
  },
  {
    text: "کدوم هدیه بیشتر خوشحالت می‌کنه؟",
    answers: [
      ["کتابی پر از راز و دانایی", "simorgh"],
      ["چیزی باارزش که نشونه وفاداری باشه", "rakhsh"],
      ["وسیله‌ای خاص و متفاوت", "div"],
      ["گل و هدیه‌ای پر از محبت", "homa"],
      ["یک اثر هنری دست‌ساز", "pari"],
      ["چیزی که شروع یک تجربه تازه باشه", "phoenix"]
    ]
  },
  {
    text: "در یک داستان افسانه‌ای دوست داری چه نقشی داشته باشی؟",
    answers: [
      ["راهنمای دانا و رازآگاه", "simorgh"],
      ["همراه قهرمان و پشتیبانش", "rakhsh"],
      ["شخصیتی قدرتمند و مرموز", "div"],
      ["نگهبان امید و خوش‌اقبالی", "homa"],
      ["موجودی جادویی و خیال‌انگیز", "pari"],
      ["پرنده‌ای که دوباره از خاکستر برمی‌خیزد", "phoenix"]
    ]
  },
  {
    text: "وقتی به آینده فکر می‌کنی، بیشتر دنبال چی هستی؟",
    answers: [
      ["شناخت بیشتر خودم و جهان", "simorgh"],
      ["ساختن زندگی‌ای محکم و قابل اعتماد", "rakhsh"],
      ["آزادی برای انتخاب مسیر خودم", "div"],
      ["آرامش و اتفاق‌های خوب", "homa"],
      ["فرصت برای خلق چیزهای تازه", "pari"],
      ["تغییر و تجربه فصل‌های جدید", "phoenix"]
    ]
  },
  {
    text: "در پایان این سفر، دوست داری کدوم حس همراهت باشه؟",
    answers: [
      ["حس دانایی و آرامش", "simorgh"],
      ["حس قدرت و اطمینان", "rakhsh"],
      ["حس آزادی و جسارت", "div"],
      ["حس امید و روشنایی", "homa"],
      ["حس شگفتی و خیال", "pari"],
      ["حس تازگی و شروعی دوباره", "phoenix"]
    ]
  }
];


// =====================================
// اتصال عناصر HTML
// =====================================

const getElement = id => document.getElementById(id);

const screens = {
  home: getElement("home-screen"),
  quiz: getElement("quiz-screen"),
  result: getElement("result-screen")
};

const startButton = getElement("start-button");
const questionCounter = getElement("question-counter");
const progressPercent = getElement("progress-percent");
const progressBar = getElement("progress-bar");
const progressTrack = getElement("progress-track");
const questionText = getElement("question-text");
const answersContainer = getElement("answers-container");
const backButton = getElement("back-button");

let currentQuestion = 0;
let selectedAnswers = [];
let finalCharacter = null;


// =====================================
// بررسی عناصر ضروری HTML
// =====================================

function validateHTML() {
  const requiredElements = [
    ...Object.values(screens),
    startButton,
    questionCounter,
    progressPercent,
    progressBar,
    progressTrack,
    questionText,
    answersContainer,
    backButton,
    getElement("result-image"),
    document.querySelector(".result-image-wrap"),
    getElement("result-name"),
    getElement("result-tagline"),
    getElement("result-description"),
    getElement("result-traits"),
    getElement("scores-container"),
    getElement("share-feedback"),
    getElement("restart-button"),
    getElement("copy-link-button"),
    getElement("share-result-button"),
    getElement("current-date"),
    getElement("footer-quiz-link")
  ];

  const missing = requiredElements.some(element => !element);

  if (missing) {
    console.error(
      "بعضی از عناصر HTML پیدا نشدند. شناسه‌های HTML را بررسی کن."
    );
    return false;
  }

  return true;
}


// =====================================
// نمایش صفحات
// =====================================

function showScreen(screenName) {
  Object.values(screens).forEach(screen => {
    screen.classList.remove("active");
  });

  screens[screenName].classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// =====================================
// شروع آزمون
// =====================================
function startQuiz() {
  currentQuestion = 0;
  selectedAnswers = [];
  finalCharacter = null;

  renderQuestion();
  showScreen("quiz");
}


// =====================================
// نمایش سؤال‌ها
// =====================================

function renderQuestion() {
  const question = questions[currentQuestion];
  const number = currentQuestion + 1;

  const percent = Math.round(
    (number / questions.length) * 100
  );

  questionCounter.textContent =
    سؤال ${number} از ${questions.length};

  progressPercent.textContent = ${percent}٪;
  progressBar.style.width = ${percent}%;

  progressTrack.setAttribute(
    "aria-valuenow",
    percent
  );

  questionText.textContent = question.text;
  answersContainer.innerHTML = "";

  question.answers.forEach(([answerText, characterId]) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-option";
    button.textContent = answerText;

    const isSelected =
      selectedAnswers[currentQuestion] === characterId;

    button.classList.toggle("selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));

    button.addEventListener("click", () => {
      selectAnswer(characterId);
    });

    answersContainer.appendChild(button);
  });

  backButton.disabled = currentQuestion === 0;
}


// =====================================
// انتخاب پاسخ
// =====================================

function selectAnswer(characterId) {
  if (!characters[characterId]) return;

  selectedAnswers[currentQuestion] = characterId;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}


// =====================================
// بازگشت به سؤال قبلی
// =====================================

function goBack() {
  if (currentQuestion === 0) return;

  currentQuestion--;
  renderQuestion();
}


// =====================================
// محاسبه امتیازها
// =====================================

function calculateScores() {
  const scores = {
    simorgh: 0,
    rakhsh: 0,
    div: 0,
    homa: 0,
    pari: 0,
    phoenix: 0
  };

  selectedAnswers.forEach(characterId => {
    if (
      Object.prototype.hasOwnProperty.call(
        scores,
        characterId
      )
    ) {
      scores[characterId]++;
    }
  });

  return scores;
}


// =====================================
// محاسبه درصدها با مجموع دقیق ۱۰۰
// =====================================

function calculatePercentages(scores) {
  const total = Object.values(scores).reduce(
    (sum, score) => sum + score,
    0
  );

  const ids = Object.keys(scores);
  const percentages = {};

  if (total === 0) return percentages;

  let assigned = 0;

  const remainders = ids.map(id => {
    const exact = (scores[id] / total) * 100;
    const base = Math.floor(exact);

    percentages[id] = base;
    assigned += base;

    return {
      id,
      remainder: exact - base
    };
  });

  remainders.sort(
    (a, b) => b.remainder - a.remainder
  );

  for (let i = 0; i < 100 - assigned; i++) {
    percentages[remainders[i].id]++;
  }

  return percentages;
}


// =====================================
// انتخاب شخصیت نهایی
// =====================================

function findWinner(scores) {
  const maxScore = Math.max(
    ...Object.values(scores)
  );

  const winners = Object.keys(scores).filter(
    id => scores[id] === maxScore
  );

  return winners[
    Math.floor(Math.random() * winners.length)
  ];
}


// =====================================
// نمایش نتیجه
// =====================================

function showResult() {
  if (selectedAnswers.length !== questions.length) {
    return;
  }

  if (selectedAnswers.some(answer => !answer)) {
    return;
  }

  const scores = calculateScores();

  finalCharacter = findWinner(scores);

  const character = characters[finalCharacter];

  // تصویر نتیجه
  const image = getElement("result-image");
  const imageWrap = document.querySelector(".result-image-wrap");

  imageWrap.querySelector(".image-fallback")?.remove();
function restartQuiz() {
  currentQuestion = 0;
  selectedAnswers = [];
  finalCharacter = null;

  showScreen("home");
}


// =====================================
// تاریخ شمسی
// =====================================

function showCurrentDate() {
  const dateElement = getElement("current-date");

  dateElement.textContent =
    new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(new Date());
}


// =====================================
// لینک فوتر
// =====================================

function setFooterLink() {
  getElement("footer-quiz-link").href =
    window.location.href;
}


// =====================================
// اتصال دکمه‌ها
// =====================================

function connectButtons() {
  startButton.addEventListener(
    "click",
    startQuiz
  );

  backButton.addEventListener(
    "click",
    goBack
  );

  getElement("restart-button").addEventListener(
    "click",
    restartQuiz
  );

  getElement("copy-link-button").addEventListener(
    "click",
    copyQuizLink
  );

  getElement("share-result-button").addEventListener(
    "click",
    shareResult
  );
}


// =====================================
// اجرای اولیه
// =====================================

function initializeQuiz() {
  if (!validateHTML()) return;

  connectButtons();
  showCurrentDate();
  setFooterLink();
}

if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeQuiz,
    { once: true }
  );
} else {
  initializeQuiz();
}
image.style.display = "block";
  image.src = createMythImage(finalCharacter);
  image.alt = تصویر ${character.name};

  // اطلاعات اسطوره
  getElement("result-name").textContent =
    character.name;

  getElement("result-tagline").textContent =
    character.tagline;

  getElement("result-description").textContent =
    character.description;

  // ویژگی‌ها
  const traitsContainer = getElement("result-traits");

  traitsContainer.innerHTML = "";

  character.traits.forEach(trait => {
    const pill = document.createElement("span");

    pill.className = "trait-pill";
    pill.textContent = trait;

    traitsContainer.appendChild(pill);
  });

  // درصد شباهت
  renderScores(scores);

  getElement("share-feedback").textContent = "";

  showScreen("result");
}


// =====================================
// نمایش درصد شباهت
// =====================================

function renderScores(scores) {
  const scoresContainer = getElement("scores-container");

  scoresContainer.innerHTML = "";

  const percentages = calculatePercentages(scores);

  Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .forEach(([id]) => {
      const percentage = percentages[id];

      const row = document.createElement("div");
      row.className = "score-row";

      const label = document.createElement("div");
      label.className = "score-label";

      const name = document.createElement("span");
      name.textContent = characters[id].name;

      const value = document.createElement("strong");
      value.textContent = ${percentage}٪;

      label.append(name, value);

      const track = document.createElement("div");
      track.className = "score-track";

      const fill = document.createElement("div");
      fill.className = "score-fill";
      fill.style.width = ${percentage}%;

      track.appendChild(fill);
      row.append(label, track);

      scoresContainer.appendChild(row);
    });
}


// =====================================
// کپی متن
// =====================================

async function copyText(text) {
  if (
    navigator.clipboard &&
    window.isSecureContext
  ) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temporaryInput = document.createElement("textarea");

  temporaryInput.value = text;
  temporaryInput.style.position = "fixed";
  temporaryInput.style.opacity = "0";

  document.body.appendChild(temporaryInput);

  temporaryInput.select();

  const successful = document.execCommand("copy");

  temporaryInput.remove();

  if (!successful) {
    throw new Error("Copy failed");
  }
}


// =====================================
// کپی لینک آزمون
// =====================================

async function copyQuizLink() {
  const feedback = getElement("share-feedback");

  try {
    await copyText(window.location.href);

    feedback.textContent =
      "لینک آزمون کپی شد! می‌تونی برای دوستات بفرستی.";
  } catch {
    feedback.textContent =
      "کپی خودکار انجام نشد. لینک بالای مرورگر رو کپی کن.";
  }
}


// =====================================
// اشتراک‌گذاری نتیجه
// =====================================

async function shareResult() {
  const feedback = getElement("share-feedback");

  if (!finalCharacter) return;

  const character = characters[finalCharacter];

  const text =
    من در آزمون «تو کدوم اسطوره‌ای؟» به ${character.name} رسیدم! تو هم امتحان کن و ببین کدوم اسطوره‌ای.;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "تو کدوم اسطوره‌ای؟",
        text,
        url: window.location.href
      });

      feedback.textContent =
        "نتیجه‌ات آماده اشتراک‌گذاری شد.";

      return;
    } catch (error) {
      if (error.name === "AbortError") return;
    }
  }

  try {
    await copyText(
      ${text}\n${window.location.href}
    );

    feedback.textContent =
      "متن نتیجه و لینک آزمون کپی شد!";
  } catch {
    feedback.textContent =
      "اشتراک‌گذاری در این مرورگر در دسترس نیست.";
  }
}


// =====================================
// شروع دوباره
// =====================================

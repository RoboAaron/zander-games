const MIN_COUNT = 1;
const MAX_COUNT = 10;
const STARS_KEY = "shepherd-count-stars-v1";
const HOW_TO_TEXT = "Count the sheep. Then tap the baby.";
const PROMISE_LINE = "Jesus came, just as God promised.";
const WOOL = ["#f7f4ee", "#fffdf8", "#e6e0d6"];

const WORDS = [
  "",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
];

const fieldEl = document.getElementById("field");
const questionEl = document.getElementById("question");
const hearHintBtn = document.getElementById("hear-hint");
const numpadEl = document.getElementById("numpad");
const cheerEl = document.getElementById("cheer");
const starsEl = document.getElementById("stars");

let count = 0;
let locked = false;
let phase = "count";
let roundToken = 0;
let stars = 0;

function soundOn() {
  return !window.Kids || window.Kids.sound.enabled;
}

function randomInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}

function speak(text) {
  if (!soundOn() || !text) return;
  if (window.Kids) {
    window.Kids.sound.speak(text, { rate: 0.9, pitch: 1.05 });
    return;
  }
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.9;
  u.pitch = 1.05;
  window.setTimeout(() => window.speechSynthesis.speak(u), 70);
}

function speakThen(text, onDone, token) {
  let finished = false;
  function finish() {
    if (finished || token !== roundToken) return;
    finished = true;
    onDone();
  }
  const wait = soundOn() && text ? Math.min(8000, 900 + String(text).length * 70) : 450;
  const timer = window.setTimeout(finish, wait);
  if (!soundOn() || !text || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.9;
  u.pitch = 1.05;
  u.onend = () => {
    window.clearTimeout(timer);
    finish();
  };
  u.onerror = () => {
    window.clearTimeout(timer);
    finish();
  };
  window.setTimeout(() => {
    if (token !== roundToken || finished) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) synth.cancel();
      window.setTimeout(() => {
        if (token !== roundToken || finished) return;
        try {
          synth.speak(u);
        } catch (err) {
          window.clearTimeout(timer);
          finish();
        }
      }, 80);
    } catch (err) {
      window.clearTimeout(timer);
      finish();
    }
  }, 40);
}

function sheepSvg(wool) {
  return (
    '<svg class="sheep" viewBox="0 0 140 110" width="140" height="110" aria-hidden="true" focusable="false">' +
    '<rect x="34" y="72" width="12" height="28" rx="5" fill="' +
    wool +
    '" stroke="#243044" stroke-width="4"/>' +
    '<rect x="78" y="72" width="12" height="28" rx="5" fill="' +
    wool +
    '" stroke="#243044" stroke-width="4"/>' +
    '<ellipse cx="64" cy="58" rx="42" ry="26" fill="' +
    wool +
    '" stroke="#243044" stroke-width="4"/>' +
    '<circle cx="104" cy="46" r="18" fill="' +
    wool +
    '" stroke="#243044" stroke-width="4"/>' +
    '<circle cx="110" cy="42" r="3" fill="#243044"/>' +
    '<ellipse cx="116" cy="50" rx="6" ry="4" fill="#f3b7c4"/>' +
    '<ellipse cx="28" cy="44" rx="12" ry="16" fill="' +
    wool +
    '" stroke="#243044" stroke-width="4"/>' +
    "</svg>"
  );
}

function babySvg() {
  return (
    '<svg class="baby" viewBox="0 0 140 120" width="140" height="120" aria-hidden="true" focusable="false">' +
    '<polygon points="70,4 78,24 100,24 82,36 88,56 70,44 52,56 58,36 40,24 62,24" fill="#ffe08a" stroke="#243044" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M22 92 L46 74 L94 74 L118 92 L100 112 L40 112 Z" fill="#a56b3c" stroke="#243044" stroke-width="4" stroke-linejoin="round"/>' +
    '<rect x="46" y="70" width="48" height="22" rx="8" fill="#fff" stroke="#243044" stroke-width="4"/>' +
    '<circle cx="70" cy="66" r="13" fill="#f0c9a0" stroke="#243044" stroke-width="4"/>' +
    "</svg>"
  );
}

function renderStars() {
  if (stars === 1) starsEl.textContent = "⭐ 1 star earned";
  else if (stars > 1) starsEl.textContent = `⭐ ${stars} stars earned`;
  else starsEl.textContent = "";
}

function addStar() {
  stars += 1;
  if (window.Kids) window.Kids.store.set(STARS_KEY, stars);
  renderStars();
}

function renderField() {
  fieldEl.replaceChildren();
  fieldEl.classList.toggle("many", count > 6);
  fieldEl.setAttribute("aria-hidden", phase === "count" ? "true" : "false");
  const spots = [];
  for (let i = 0; i < count; i += 1) spots.push("sheep");
  if (phase === "find") {
    spots.splice(randomInt(0, spots.length), 0, "baby");
  }
  spots.forEach((kind, i) => {
    if (kind === "baby") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "baby-btn";
      btn.setAttribute("aria-label", "The baby");
      btn.innerHTML = babySvg();
      btn.addEventListener("click", onBaby);
      fieldEl.appendChild(btn);
      return;
    }
    const span = document.createElement("span");
    span.className = "animal";
    span.innerHTML = sheepSvg(WOOL[i % WOOL.length]);
    span.style.animationDelay = `${i * 0.03}s`;
    fieldEl.appendChild(span);
  });
}

function setPadDisabled(disabled) {
  numpadEl.querySelectorAll(".num-btn").forEach((btn) => {
    btn.disabled = disabled;
  });
}

function hintText() {
  if (phase === "find") return "Find the baby.";
  return "How many sheep do you see?";
}

function showFind() {
  phase = "find";
  locked = false;
  questionEl.textContent = "Find the baby";
  numpadEl.hidden = true;
  renderField();
  speak("Find the baby.");
}

function newRound() {
  roundToken += 1;
  phase = "count";
  locked = false;
  cheerEl.textContent = "";
  numpadEl.hidden = false;
  count = randomInt(MIN_COUNT, MAX_COUNT);
  questionEl.textContent = "How many?";
  renderField();
  setPadDisabled(false);
}

function onCorrect() {
  locked = true;
  const token = roundToken;
  const word = WORDS[count] || String(count);
  cheerEl.textContent = `Yes! ${count}!`;
  setPadDisabled(true);
  speakThen(`Yes! There are ${word}!`, () => showFind(), token);
}

function onWrong(btn) {
  btn.classList.add("wrong");
  window.setTimeout(() => btn.classList.remove("wrong"), 500);
  speak("Try again!");
}

function onBaby() {
  if (locked || phase !== "find") return;
  locked = true;
  roundToken += 1;
  addStar();
  cheerEl.textContent = PROMISE_LINE;
  questionEl.textContent = PROMISE_LINE;
  speak(PROMISE_LINE);
  window.setTimeout(newRound, 2200);
}

function buildNumpad() {
  for (let n = MIN_COUNT; n <= MAX_COUNT; n += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "num-btn";
    btn.textContent = String(n);
    btn.setAttribute("aria-label", String(n));
    btn.addEventListener("click", () => {
      if (locked || phase !== "count") return;
      if (n === count) onCorrect();
      else onWrong(btn);
    });
    numpadEl.appendChild(btn);
  }
}

hearHintBtn.addEventListener("click", () => {
  speak(hintText());
});

function initReadToMe() {
  if (!window.Kids) return;
  const bar = document.getElementById("kids-topbar");
  if (bar) {
    bar.appendChild(window.Kids.homeButton("../"));
    const spacer = document.createElement("span");
    spacer.className = "kids-topbar-spacer";
    bar.appendChild(spacer);
    bar.appendChild(window.Kids.fullscreenButton());
    bar.appendChild(window.Kids.muteButton());
  }
  const label = document.getElementById("how-to");
  if (label) label.appendChild(window.Kids.hearButton(HOW_TO_TEXT, { ariaLabel: "Hear how to play" }));
  window.Kids.speakInstructionOnce(HOW_TO_TEXT);
}

function restoreStars() {
  if (!window.Kids) return;
  const saved = window.Kids.store.get(STARS_KEY, 0);
  stars = typeof saved === "number" && saved >= 0 ? saved : 0;
  renderStars();
}

initReadToMe();
restoreStars();
buildNumpad();
newRound();

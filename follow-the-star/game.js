const FIELD_SIZE = 3;
const SPOT_MS = 1100;
const STORE_KEY = "follow-the-star-v2";
const SET_NAME = "Follow the star";
const HOW_TO = "Tap a picture to keep it. Tap a picture in your book to hear it again.";
// Austin Stone kids truth 4, said at the start of every retelling.
const BIG_TRUTH = "I am born a sinner, and I need a rescuer.";
// Austin Stone Advent 2026: he came to save, and he will come again to rule.
const COMING_AGAIN = "Jesus came to save us, and he will come again to rule over us.";
const BURST_COLORS = ["#ffd166", "#fff6dc", "#8ecae6", "#f7f4ee", "#c8f76b", "#f6a04d"];

// One sitting, story order, one sentence each. Lines follow Austin Stone:
// eternal Son, conceived by the Spirit, promise kept, God with us,
// the Lord the Rescuer, tell the news, worship the King.
// The last line is their kids phrase for Jesus the Rescuer.
const CARDS = [
  { id: "mary", name: "Mary", line: "An angel told Mary that Jesus, God's Son forever, would be born." },
  { id: "joseph", name: "Joseph", line: "An angel told Joseph the baby is from the Holy Spirit, and Jesus will save his people." },
  { id: "journey", name: "Journey", line: "Mary and Joseph went to Bethlehem, and God kept his promise." },
  { id: "manger", name: "Manger", line: "Jesus, God with us, was born and laid where the animals eat." },
  { id: "shepherds", name: "Shepherds", line: "The angel said do not be afraid, because the Lord, Jesus the Rescuer, is born." },
  { id: "praise", name: "Praise", line: "The shepherds praised God and told people that Jesus the Rescuer was born." },
  { id: "star", name: "Star", line: "Wise men followed the star and worshiped Jesus the King." },
  { id: "rescuer", name: "Rescuer", line: "Jesus is the Rescuer who can bring me to the greatest treasure in the world." },
];

const cheerEl = document.getElementById("cheer");
const spokenEl = document.getElementById("spoken");
const fieldEl = document.getElementById("field");
const progressEl = document.getElementById("progress");
const pipsEl = document.getElementById("pips");
const bookListEl = document.getElementById("book-list");
const hearStoryBtn = document.getElementById("hear-story");
const resetBtn = document.getElementById("reset-btn");
const howToEl = document.getElementById("how-to");

const field = [];
const slotButtons = [];
let state = null;
let locked = false;
let dealGen = 0;
let playToken = 0;
let audioCtx = null;

function cardById(id) {
  return CARDS.find((card) => card.id === id);
}

function artUrl(id) {
  return `art/${id}.svg`;
}

function soundOn() {
  return !window.Kids || window.Kids.sound.enabled;
}

function isFound(id) {
  return state.found.includes(id);
}

function isComplete() {
  return state.found.length === CARDS.length;
}

function loadState() {
  const fresh = { found: [] };
  const raw = window.Kids ? window.Kids.store.get(STORE_KEY, null) : null;
  const ids = raw && Array.isArray(raw.found) ? raw.found : [];
  ids.forEach((id) => {
    if (cardById(id) && !fresh.found.includes(id)) fresh.found.push(id);
  });
  return fresh;
}

function saveState() {
  if (window.Kids) window.Kids.store.set(STORE_KEY, state);
}

function stopPlayback() {
  playToken += 1;
  clearHighlights();
  if (window.Kids) window.Kids.sound.cancel();
  else if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function speakLine(text) {
  stopPlayback();
  if (!soundOn() || !text) return;
  if (window.Kids) window.Kids.sound.speak(text, { rate: 0.92, pitch: 1.05 });
}

function speakThen(text, onDone, token) {
  let finished = false;
  function finish() {
    if (finished || token !== playToken) return;
    finished = true;
    onDone();
  }
  const wait = soundOn() ? Math.min(16000, 900 + String(text).length * 70) : 700;
  const timer = window.setTimeout(finish, wait);
  if (!soundOn() || !window.speechSynthesis) return;
  const u = new SpeechSynthesisUtterance(text);
  u.rate = 0.92;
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
    if (token !== playToken) return;
    try {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) synth.cancel();
      window.setTimeout(() => {
        if (token !== playToken) return;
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

function runSteps(steps) {
  const token = ++playToken;
  if (window.Kids) window.Kids.sound.cancel();
  let index = 0;
  function run() {
    if (token !== playToken) return;
    if (index >= steps.length) {
      clearHighlights();
      return;
    }
    const step = steps[index];
    index += 1;
    highlight(step.id || null);
    spokenEl.textContent = step.show;
    speakThen(step.say, run, token);
  }
  window.setTimeout(run, 90);
}

function playStory(withCheer) {
  const steps = [];
  if (withCheer) {
    steps.push({ say: "You found the whole story!", show: "You found the whole story!" });
  }
  steps.push({ say: BIG_TRUTH, show: BIG_TRUTH });
  CARDS.forEach((card) => {
    steps.push({ id: card.id, say: card.line, show: card.line });
  });
  steps.push({ say: COMING_AGAIN, show: COMING_AGAIN });
  runSteps(steps);
}

function getAudioCtx() {
  if (audioCtx) return audioCtx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  try {
    audioCtx = new AC();
  } catch (err) {
    return null;
  }
  return audioCtx;
}

function playTone(freq, start, dur, gain, type) {
  const ctx = getAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.value = freq;
  const t0 = ctx.currentTime + start;
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

function playChime(kind) {
  if (!soundOn()) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === "suspended") ctx.resume();
    if (kind === "complete") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => playTone(freq, i * 0.14, 0.5, 0.18, "triangle"));
    } else if (kind === "new") {
      [659.25, 830.61, 987.77].forEach((freq, i) => playTone(freq, i * 0.1, 0.35, 0.16, "triangle"));
    } else {
      [587.33, 880].forEach((freq, i) => playTone(freq, i * 0.09, 0.26, 0.13, "sine"));
    }
  } catch (err) {
    /* a missing sound must not block the tap */
  }
}

function burstAt(x, y, big) {
  const layer = document.createElement("div");
  layer.className = "burst";
  layer.style.left = `${x}px`;
  layer.style.top = `${y}px`;
  const count = big ? 22 : 12;
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("span");
    dot.className = "burst-dot";
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6;
    const dist = (big ? 90 : 60) + Math.random() * (big ? 80 : 40);
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist - 20}px`);
    dot.style.background = BURST_COLORS[i % BURST_COLORS.length];
    layer.appendChild(dot);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1100);
}

function celebrate() {
  playChime("complete");
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (let i = 0; i < 5; i += 1) {
    window.setTimeout(() => burstAt(Math.random() * w, h * 0.08 + Math.random() * h * 0.45, true), i * 160);
  }
}

function clearHighlights() {
  bookListEl.querySelectorAll(".is-speaking").forEach((el) => el.classList.remove("is-speaking"));
}

function highlight(id) {
  clearHighlights();
  if (!id) return;
  const card = bookListEl.querySelector(`[data-id="${id}"]`);
  if (!card) return;
  card.classList.add("is-speaking");
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  card.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
}

function randomItem(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function pickCard(exclude) {
  let pool = CARDS.filter((card) => !exclude.includes(card.id) && !isFound(card.id));
  if (!pool.length) pool = CARDS.filter((card) => !exclude.includes(card.id));
  if (!pool.length) pool = CARDS;
  return randomItem(pool);
}

function fillCard(index) {
  const card = field[index];
  const btn = slotButtons[index];
  btn.dataset.index = String(index);
  btn.classList.remove("spotting");
  btn.setAttribute("aria-label", card.name);
  const img = btn.querySelector("img");
  img.src = artUrl(card.id);
  img.alt = "";
  btn.querySelector(".card-name").textContent = card.name;
}

function makeFieldCard(index) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "story-card";
  const art = document.createElement("span");
  art.className = "card-art";
  const img = document.createElement("img");
  img.alt = "";
  img.draggable = false;
  art.appendChild(img);
  const name = document.createElement("span");
  name.className = "card-name";
  const splash = document.createElement("span");
  splash.className = "splash";
  splash.setAttribute("aria-hidden", "true");
  btn.append(art, name, splash);
  btn.addEventListener("click", () => onSpot(Number(btn.dataset.index)));
  slotButtons[index] = btn;
  fieldEl.appendChild(btn);
  fillCard(index);
  return btn;
}

function renderBook() {
  const found = CARDS.filter((card) => isFound(card.id));
  progressEl.textContent = `Found ${found.length} of ${CARDS.length}`;
  hearStoryBtn.hidden = !isComplete();
  pipsEl.replaceChildren();
  CARDS.forEach((card) => {
    const pip = document.createElement("span");
    pip.className = "pip" + (isFound(card.id) ? " is-found" : "");
    pipsEl.appendChild(pip);
  });
  bookListEl.replaceChildren();
  if (!found.length) {
    const empty = document.createElement("p");
    empty.className = "book-empty";
    empty.textContent = "No pictures yet. Tap one above!";
    bookListEl.appendChild(empty);
    return;
  }
  found.forEach((card) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "book-card";
    btn.dataset.id = card.id;
    btn.setAttribute("aria-label", card.name);
    const art = document.createElement("span");
    art.className = "card-art";
    const img = document.createElement("img");
    img.src = artUrl(card.id);
    img.alt = "";
    img.draggable = false;
    art.appendChild(img);
    const name = document.createElement("span");
    name.className = "card-name";
    name.textContent = card.name;
    btn.append(art, name);
    btn.addEventListener("click", () => {
      cheerEl.textContent = card.name;
      spokenEl.textContent = card.line;
      speakLine(card.line);
    });
    li.appendChild(btn);
    bookListEl.appendChild(li);
  });
}

function dealFresh() {
  dealGen += 1;
  locked = false;
  const exclude = [];
  for (let i = 0; i < FIELD_SIZE; i += 1) {
    const card = pickCard(exclude);
    exclude.push(card.id);
    field[i] = card;
    if (slotButtons[i]) fillCard(i);
  }
}

function slideIn(index, gen) {
  const next = pickCard(field.map((card) => card.id));
  const unfoundElsewhere = field
    .map((card, i) => ({ card, i }))
    .filter(({ card, i }) => i !== index && !isFound(card.id));
  if (isFound(next.id) && unfoundElsewhere.length) {
    const swap = unfoundElsewhere[0];
    field[index] = swap.card;
    field[swap.i] = next;
    if (gen === dealGen) {
      fillCard(index);
      fillCard(swap.i);
    }
    return;
  }
  field[index] = next;
  if (gen === dealGen) fillCard(index);
}

function onSpot(index) {
  if (locked) return;
  const card = field[index];
  if (!card) return;
  locked = true;
  const gen = dealGen;
  const btn = slotButtons[index];
  btn.classList.add("spotting");

  const wasNew = !isFound(card.id);
  const completes = wasNew && state.found.length + 1 === CARDS.length;
  if (wasNew) {
    state.found.push(card.id);
    saveState();
  }
  const rect = btn.getBoundingClientRect();
  burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, wasNew || completes);
  renderBook();

  if (completes) {
    cheerEl.textContent = "You found the whole story!";
    spokenEl.textContent = card.line;
    celebrate();
    playStory(true);
  } else {
    cheerEl.textContent = wasNew ? `New! ${card.name}` : card.name;
    spokenEl.textContent = card.line;
    playChime(wasNew ? "new" : "spot");
    speakLine(card.line);
  }

  window.setTimeout(() => {
    if (gen !== dealGen) return;
    slideIn(index, gen);
    locked = false;
  }, SPOT_MS);
}

function initChrome() {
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
  const text = howToEl.querySelector(".how-to-text");
  if (text) text.textContent = HOW_TO;
  howToEl.appendChild(window.Kids.hearButton(HOW_TO, { ariaLabel: "Hear how to play" }));
  window.Kids.speakInstructionOnce(HOW_TO);
}

function start() {
  state = loadState();
  initChrome();
  for (let i = 0; i < FIELD_SIZE; i += 1) field.push(null);
  dealFresh();
  for (let i = 0; i < FIELD_SIZE; i += 1) makeFieldCard(i);
  renderBook();
  cheerEl.textContent = isComplete() ? "You found the whole story!" : SET_NAME;

  hearStoryBtn.addEventListener("click", () => {
    if (!isComplete()) return;
    cheerEl.textContent = SET_NAME;
    playStory(false);
  });

  resetBtn.addEventListener("click", () => {
    if (!state.found.length) return;
    if (!window.confirm("Start over and clear this book?")) return;
    state.found = [];
    saveState();
    stopPlayback();
    cheerEl.textContent = SET_NAME;
    spokenEl.textContent = "";
    dealFresh();
    renderBook();
  });
}

start();

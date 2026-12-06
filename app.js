"use strict";

const sections = {
  TWK: { name: "Tes Wawasan Kebangsaan", count: 30, threshold: 65, topics: "Nasionalisme, integritas, bela negara, empat konsensus kebangsaan, dan Bahasa Indonesia." },
  TIU: { name: "Tes Intelegensia Umum", count: 35, threshold: 80, topics: "Penalaran verbal, numerik, dan figural." },
  TKP: { name: "Tes Karakteristik Pribadi", count: 45, threshold: 166, topics: "Pelayanan publik, jejaring kerja, sosial budaya, adaptasi TIK, profesionalisme, dan anti radikalisme." }
};
const sectionKeys = Object.keys(sections);
const letters = "ABCDE";
const duration = 100 * 60 * 1000;
const storageKey = "skd-cpns-2026-v1";
const packPreferenceKey = "skd-cpns-2026-pack";
const resultStates = {
  correct: { label: "Benar", mark: "✓" },
  wrong: { label: "Salah", mark: "×" },
  blank: { label: "Kosong", mark: "–" },
  partial: { label: "Poin sebagian", mark: "+" }
};
const figureDescriptions = {
  57: ["Panah ke atas dengan satu titik, ke kanan dengan dua titik, ke bawah dengan satu titik, ke kiri dengan dua titik, lalu panel kosong.", "Panah ke kiri, satu titik", "Panah ke atas, satu titik", "Panah ke atas, dua titik", "Panah ke kanan, satu titik", "Panah ke bawah, dua titik"],
  58: ["Posisi bulatan penuh dan kosong, berurutan: kiri atas dan kanan atas, kanan atas dan kanan bawah, kanan bawah dan kiri bawah, kiri bawah dan kiri atas, lalu panel kosong.", "Kosong kiri atas, penuh kanan atas", "Penuh kiri atas, kosong kiri bawah", "Kosong kanan atas, penuh kanan bawah", "Penuh kiri atas, kosong kanan atas", "Kosong kiri atas, penuh kanan bawah"],
  59: ["Lingkaran penuh dengan satu titik, persegi kosong dengan satu titik, segitiga penuh dengan dua titik, lingkaran kosong dengan dua titik, persegi penuh dengan tiga titik, lalu panel kosong.", "Segitiga penuh, tiga titik", "Lingkaran kosong, tiga titik", "Segitiga kosong, dua titik", "Persegi kosong, empat titik", "Segitiga kosong, tiga titik"],
  60: ["Panel pertama berisi bulatan penuh di kiri atas dan bulatan kosong di kanan bawah. Panel kedua berisi bulatan penuh di kanan atas dan bulatan kosong di kiri bawah. Panel ketiga berisi dua bulatan penuh di atas dan bulatan kosong di kiri bawah.", "Dua bulatan penuh di atas, kosong di kanan bawah", "Kosong di kiri atas, dua bulatan penuh di bawah", "Dua bulatan penuh di atas, kosong di kiri bawah", "Kosong di kanan atas, dua bulatan penuh di bawah", "Kosong di kiri atas, penuh di kanan bawah"],
  61: ["Lingkaran penuh dengan satu titik berubah menjadi lingkaran kosong dengan tiga titik. Gambar ketiga adalah persegi kosong dengan dua titik.", "Persegi penuh, empat titik", "Persegi penuh, dua titik", "Persegi penuh, tiga titik", "Segitiga penuh, empat titik", "Persegi kosong, empat titik"],
  62: ["Panah ke atas dengan tiga titik berubah menjadi panah ke bawah dengan dua titik. Gambar ketiga adalah panah ke kanan dengan empat titik.", "Panah ke kiri, empat titik", "Panah ke atas, tiga titik", "Panah ke kiri, tiga titik", "Panah ke kanan, tiga titik", "Panah ke bawah, tiga titik"],
  63: ["Matriks 3 kali 3. Posisi titik di baris pertama per sel: kiri atas; kanan atas; kedua sudut atas. Baris kedua: kiri bawah; kanan bawah; kedua sudut bawah. Baris ketiga: kiri atas dan kanan bawah; kiri atas dan kiri bawah; sel kosong.", "Kiri atas, kanan atas, dan kiri bawah", "Kedua sudut bawah", "Kiri atas dan kanan bawah", "Kiri atas dan kedua sudut bawah", "Keempat sudut"],
  64: ["Matriks 3 kali 3. Posisi titik di baris pertama per sel: kedua sudut atas; kanan atas dan kiri bawah; kedua sudut kiri. Baris kedua: kedua sudut bawah; kedua sudut kanan; kanan atas dan kiri bawah. Baris ketiga: kedua sudut kiri; kiri atas dan kanan bawah; sel kosong.", "Kedua sudut bawah", "Kiri atas", "Kedua sudut kiri", "Kanan bawah", "Kiri atas dan kedua sudut bawah"],
  65: ["Matriks 3 kali 3, semua bentuk berisi kosong. Baris pertama: lingkaran satu titik, persegi dua titik, segitiga tiga titik. Baris kedua: persegi tiga titik, segitiga satu titik, lingkaran dua titik. Baris ketiga: segitiga dua titik, lingkaran tiga titik, sel kosong.", "Lingkaran kosong, satu titik", "Persegi kosong, satu titik", "Persegi penuh, satu titik", "Persegi kosong, tiga titik", "Segitiga kosong, satu titik"]
};

const get = (id) => document.getElementById(id);
const views = { login: get("login-view"), home: get("home-view"), quiz: get("quiz-view"), result: get("result-view") };
const guide = get("guide-dialog");
const confirmDialog = get("confirm-dialog");
const packs = {
  advanced: {
    label: "Paket Lanjutan",
    questions: advancedPack.questions,
    figures: advancedPack.figures,
    descriptions: advancedPack.descriptions,
    storageKey: "skd-cpns-2026-advanced-v1"
  },
  original: { label: "Paket Awal", questions, figures, descriptions: figureDescriptions, storageKey }
};
let packId = preferredPack();
let pack = packs[packId];
let data = load();
let view = "login";
let result = data.last;
let reviewing = false;
let reviewIndex = 0;
let reviewFilter = "all";
let pendingAction = null;
let gridButtons = [];

function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}

function sectionTag(key) {
  return element("span", "tag " + key.toLowerCase(), key);
}

function questionsFor(mode) {
  return mode === "full" ? pack.questions : pack.questions.filter((question) => question.section === mode);
}

function preferredPack() {
  try {
    if (profiles.read(packPreferenceKey) === "original") return "original";
  } catch {
    // The default remains usable without local storage.
  }
  return "advanced";
}

function load() {
  try {
    const saved = JSON.parse(profiles.read(pack.storageKey));
    if (saved) return { active: restore(saved.active, false), last: restore(saved.last, true) };
  } catch {
    // The current page can still run with in-memory progress.
  }
  return { active: null, last: null };
}

function restore(attempt, completed) {
  if (!attempt || !["full", ...sectionKeys].includes(attempt.mode)) return null;
  if (!completed && attempt.mode === "full" && !Number.isFinite(attempt.deadline)) return null;
  const bank = questionsFor(attempt.mode);
  const answers = {};
  for (const { id } of bank) {
    const option = attempt.answers?.[id];
    if (Number.isInteger(option) && option >= 0 && option < letters.length) answers[id] = option;
  }
  return {
    mode: attempt.mode,
    deadline: attempt.mode === "full" ? attempt.deadline : null,
    index: Number.isInteger(attempt.index) && attempt.index >= 0 && attempt.index < bank.length ? attempt.index : 0,
    answers,
    flags: Array.isArray(attempt.flags) ? bank.filter(({ id }) => attempt.flags.includes(id)).map(({ id }) => id) : [],
    expired: Boolean(attempt.expired)
  };
}

function save() {
  try {
    profiles.write(pack.storageKey, JSON.stringify(data));
  } catch {
    get("resume-info").dataset.storage = "unavailable";
  }
}

function show(name, focusId) {
  view = name;
  for (const [key, section] of Object.entries(views)) section.hidden = key !== name;
  window.scrollTo(0, 0);
  if (focusId) get(focusId).focus({ preventScroll: true });
}

function showHome(focus = true) {
  if (!profiles.signedIn()) {
    show("login", focus ? "login-title" : null);
    return;
  }
  const attempt = data.active;
  const label = attempt ? (attempt.mode === "full" ? "simulasi" : "latihan " + attempt.mode) : "";
  get("start-full").textContent = attempt ? "Lanjutkan " + label : "Mulai simulasi";
  get("switch-full").hidden = !attempt || attempt.mode === "full";
  get("last-result").hidden = !data.last;
  const info = get("resume-info");
  const storageNote = info.dataset.storage ? "Penyimpanan browser tidak tersedia. Progres berlaku selama halaman ini terbuka." : "";
  const activeNote = attempt ? Object.keys(attempt.answers).length + " dari " + questionsFor(attempt.mode).length + " soal terjawab." : "";
  info.textContent = [activeNote, storageNote].filter(Boolean).join(" ");
  info.hidden = !info.textContent;
  show("home", focus ? "home-title" : null);
}

function switchPack(next) {
  packId = next;
  pack = packs[packId];
  get("pack-select").value = packId;
  data = load();
  result = data.last;
  reviewing = false;
  if (expireIfNeeded()) showResult(data.last);
  else showHome(false);
}

function ask(title, message, actionText, callback) {
  get("confirm-title").textContent = title;
  get("confirm-text").textContent = message;
  get("confirm-action").textContent = actionText;
  confirmDialog.returnValue = "";
  pendingAction = callback;
  confirmDialog.showModal();
}

function requestStart(mode) {
  if (data.active?.mode === mode) {
    openQuiz(false);
    return;
  }
  const start = () => {
    data.active = { mode, deadline: mode === "full" ? Date.now() + duration : null, index: 0, answers: {}, flags: [] };
    save();
    openQuiz(false);
  };
  if (data.active) {
    const timerNotice = mode === "full" ? " Timer 100 menit akan dimulai." : "";
    ask("Ganti latihan?", "Progres latihan yang sedang berjalan akan dihapus." + timerNotice, "Mulai latihan baru", start);
  } else if (mode === "full") {
    ask("Mulai simulasi penuh?", "Waktu 100 menit dimulai setelah Anda menekan Mulai. Saat waktu habis, jawaban dinilai otomatis.", "Mulai", start);
  } else {
    start();
  }
}

function buildPracticeCards() {
  const cards = sectionKeys.map((key) => {
    const section = sections[key];
    const card = element("article", "practice-card");
    const header = element("div", "practice-card-header");
    header.append(sectionTag(key), element("span", "", section.count + " soal"));
    const button = element("button", "button outlined small", "Latihan " + key);
    button.type = "button";
    button.addEventListener("click", () => requestStart(key));
    card.append(header, element("h3", "", section.name), element("p", "", section.topics), button);
    return card;
  });
  get("practice-cards").replaceChildren(...cards);
}

function openQuiz(review, index = 0) {
  reviewing = review;
  reviewIndex = index;
  if (!review && expireIfNeeded()) {
    showResult(data.last);
    return;
  }
  const attempt = reviewing ? result : data.active;
  const full = attempt.mode === "full";
  const title = full ? "Simulasi SKD" : "Latihan " + attempt.mode;
  get("quiz-title").textContent = reviewing ? "Pembahasan " + (full ? "SKD" : attempt.mode) : title;
  const mode = reviewing ? "Tinjau jawaban" : full ? "Simulasi penuh" : "Latihan per subtes";
  get("quiz-mode").textContent = mode + " · " + pack.label;
  get("timer").hidden = reviewing || !full;
  get("finish-quiz").textContent = reviewing ? "Kembali ke hasil" : full ? "Selesaikan simulasi" : "Selesaikan latihan";
  get("answer-review").hidden = !reviewing;
  get("clear-answer").parentElement.hidden = reviewing;
  buildGrid(attempt);
  show("quiz", "quiz-title");
  renderQuestion();
  updateTimer();
}

function buildGrid(attempt) {
  const grid = get("question-grid");
  const entries = questionsFor(attempt.mode).map((question, index) => ({ question, index }));
  gridButtons = buildNumberGrid(grid, entries, goToQuestion);
  if (reviewing) gridButtons.forEach((button, index) => markResultButton(button, entries[index].question, attempt));
  const states = reviewing
    ? Object.entries(resultStates).map(([key, state]) => [key, state.label])
    : [["current", "Aktif"], ["answered", "Terjawab"], ["", "Kosong"], ["flagged", "Ragu"]];
  renderLegend(get("navigator-legend"), states);
}

function buildNumberGrid(target, entries, openQuestion) {
  const groups = new Map();
  const buttons = entries.map(({ question, index }) => {
    if (!groups.has(question.section)) {
      const group = element("div", "grid-section");
      group.append(element("p", "grid-label", question.section));
      groups.set(question.section, group);
    }
    const button = element("button", "grid-button", question.id);
    button.type = "button";
    button.addEventListener("click", () => openQuestion(index));
    groups.get(question.section).append(button);
    return button;
  });
  target.replaceChildren(...groups.values());
  return buttons;
}

function renderLegend(target, states) {
  const legend = states.map(([state, label]) => {
    const item = element("span", "legend-item");
    item.append(element("i", "legend-swatch " + state), document.createTextNode(label));
    return item;
  });
  target.replaceChildren(...legend);
}

function markResultButton(button, question, attempt) {
  const state = answerState(question, attempt);
  button.classList.add("marked", state);
  const symbol = element("span", "box-mark", resultStates[state].mark);
  symbol.setAttribute("aria-hidden", "true");
  button.replaceChildren(document.createTextNode(question.id), symbol);
  button.setAttribute("aria-label", "Soal " + question.id + ", " + resultStates[state].label.toLowerCase() + ", " + points(question, attempt) + " dari 5 poin");
}

function renderGrid(attempt, bank, index) {
  const answered = Object.keys(attempt.answers).length;
  get("navigator-progress").textContent = answered + " dari " + bank.length + " terjawab";
  const progress = get("answer-progress");
  progress.max = bank.length;
  progress.value = answered;
  for (const [position, button] of gridButtons.entries()) {
    const question = bank[position];
    const id = question.id;
    const hasAnswer = attempt.answers[id] !== undefined;
    const flagged = attempt.flags.includes(id);
    const current = position === index;
    if (!reviewing) {
      button.classList.toggle("answered", hasAnswer);
      button.classList.toggle("flagged", flagged);
      button.setAttribute("aria-label", "Soal " + id + (hasAnswer ? ", terjawab" : ", kosong") + (flagged ? ", ragu" : ""));
    }
    button.classList.toggle("current", current);
    if (current) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  const grid = get("question-grid");
  const current = gridButtons[index];
  if (current) {
    const bounds = current.getBoundingClientRect();
    const frame = grid.getBoundingClientRect();
    if (bounds.top < frame.top) grid.scrollTop -= frame.top - bounds.top + 5;
    else if (bounds.bottom > frame.bottom) grid.scrollTop += bounds.bottom - frame.bottom + 5;
  }
}

function renderQuestion() {
  const attempt = reviewing ? result : data.active;
  const bank = questionsFor(attempt.mode);
  const index = reviewing ? reviewIndex : attempt.index;
  const question = bank[index];
  const graphics = pack.figures[question.id];
  const selected = attempt.answers[question.id];
  get("question-position").textContent = "Soal " + question.id + (attempt.mode === "full" ? " dari " + bank.length : " · " + (index + 1) + " dari " + bank.length);
  const tag = get("question-section");
  tag.textContent = question.section;
  tag.className = "tag " + question.section.toLowerCase();
  get("question-prompt").textContent = question.prompt;
  const image = get("question-figure");
  image.hidden = !graphics;
  if (graphics) {
    image.src = graphics[0];
    image.alt = pack.descriptions[question.id][0];
  } else {
    image.removeAttribute("src");
    image.alt = "";
  }
  const options = get("question-options");
  options.classList.toggle("figure-options", Boolean(graphics));
  options.replaceChildren(...Array.from(letters, (letter, option) => {
    const row = element(reviewing ? "div" : "label", "option");
    const key = element("span", "option-key", letter);
    if (!reviewing) {
      const input = element("input", "sr-only");
      input.type = "radio";
      input.name = "answer";
      input.checked = option === selected;
      input.addEventListener("change", () => chooseAnswer(question.id, option));
      row.append(input);
      row.classList.toggle("selected", input.checked);
    } else {
      row.classList.toggle("best", question.scores[option] === 5);
      row.classList.toggle("chosen-low", option === selected && question.scores[option] < 5);
    }
    row.append(key);
    if (graphics) {
      const optionImage = element("img", "option-image");
      optionImage.src = graphics[option + 1];
      optionImage.alt = pack.descriptions[question.id][option + 1];
      row.append(optionImage);
    } else {
      row.append(element("span", "", question.options[option]));
    }
    if (reviewing) row.append(element("span", "option-points", question.scores[option] + " poin"));
    return row;
  }));
  if (reviewing) {
    const answer = letters[question.scores.indexOf(5)];
    const own = selected === undefined ? "Kosong" : letters[selected];
    const detail = element("p");
    detail.append(element("strong", "", question.section === "TKP" ? "Pilihan bernilai 5 " : "Kunci jawaban "),
      document.createTextNode(answer + " · Jawaban Anda " + own + " · " + points(question, attempt) + "/5 poin"));
    const explanation = element("p", "", question.explanation);
    const review = get("answer-review");
    review.replaceChildren(detail, element("p", "eyebrow", question.topic), explanation);
    if (question.references?.length) {
      const sources = element("ul", "answer-sources");
      for (const { code, part } of question.references) {
        const { title, url } = advancedPack.sources[code];
        const link = element("a", "", title);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        const item = element("li");
        item.append(link, document.createTextNode(" · " + part));
        sources.append(item);
      }
      review.append(sources);
    }
  }
  get("clear-answer").disabled = selected === undefined;
  get("flag-answer").setAttribute("aria-pressed", String(attempt.flags.includes(question.id)));
  get("previous-question").disabled = index === 0;
  get("next-question").textContent = index + 1 === bank.length ? (reviewing ? "Kembali ke hasil" : "Selesaikan") : "Berikutnya";
  renderGrid(attempt, bank, index);
}

function goToQuestion(index) {
  if (reviewing) {
    reviewIndex = index;
  } else {
    if (expireIfNeeded()) return;
    data.active.index = index;
    save();
  }
  renderQuestion();
  get("question-prompt").focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function chooseAnswer(id, option) {
  if (expireIfNeeded()) return;
  const attempt = data.active;
  attempt.answers[id] = option;
  save();
  const options = get("question-options").children;
  Array.from(options).forEach((row, i) => row.classList.toggle("selected", i === option));
  get("clear-answer").disabled = false;
  renderGrid(attempt, questionsFor(attempt.mode), attempt.index);
}

function activeQuestion() {
  return questionsFor(data.active.mode)[data.active.index];
}

function finishAttempt(expired) {
  data.last = { ...data.active, expired };
  data.active = null;
  save();
  return data.last;
}

function expireIfNeeded() {
  if (!data.active?.deadline || data.active.deadline > Date.now()) return false;
  if (confirmDialog.open) confirmDialog.close("cancel");
  const finished = finishAttempt(true);
  if (view === "quiz" && !reviewing) showResult(finished);
  else if (view === "home") showHome(false);
  return true;
}

function updateTimer() {
  if (expireIfNeeded() || view !== "quiz" || reviewing || !data.active?.deadline) return;
  const seconds = Math.max(0, Math.ceil((data.active.deadline - Date.now()) / 1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds / 60) % 60;
  get("timer-value").textContent = [hours, minutes, seconds % 60]
    .map((part) => String(part).padStart(2, "0")).join(":");
  get("timer").classList.toggle("urgent", seconds <= 300);
}

function requestFinish() {
  if (reviewing) {
    showResult(result, false);
    return;
  }
  if (expireIfNeeded()) return;
  const attempt = data.active;
  const bank = questionsFor(attempt.mode);
  const blanks = bank.length - Object.keys(attempt.answers).length;
  const notice = blanks ? blanks + " soal masih kosong dan akan bernilai 0. " : "";
  ask("Selesaikan latihan?", notice + "Jawaban akan dikunci dan hasil latihan ditampilkan.", "Lihat hasil", () => {
    if (!expireIfNeeded()) showResult(finishAttempt(false));
  });
}

function points(question, attempt) {
  return question.scores[attempt.answers[question.id]] ?? 0;
}

function answerState(question, attempt) {
  if (attempt.answers[question.id] === undefined) return "blank";
  const score = points(question, attempt);
  if (score === 5) return "correct";
  return score > 0 ? "partial" : "wrong";
}

function summarize(attempt) {
  const bank = questionsFor(attempt.mode);
  const keys = attempt.mode === "full" ? sectionKeys : [attempt.mode];
  const breakdown = keys.map((key) => {
    const { count, threshold } = sections[key];
    const score = bank.filter((question) => question.section === key)
      .reduce((sum, question) => sum + points(question, attempt), 0);
    return { key, score, maximum: count * 5, threshold, passed: score >= threshold };
  });
  const counts = { correct: 0, wrong: 0, blank: 0, partial: 0 };
  for (const question of bank) counts[answerState(question, attempt)] += 1;
  return {
    bank,
    breakdown,
    counts,
    total: breakdown.reduce((sum, item) => sum + item.score, 0),
    mode: attempt.mode === "full" ? "Simulasi penuh" : "Latihan " + attempt.mode
  };
}

function showResult(attempt, resetFilter = true) {
  result = attempt;
  reviewing = false;
  if (resetFilter) reviewFilter = "all";
  const { bank, breakdown, counts, total, mode } = summarize(attempt);
  const met = breakdown.filter(({ passed }) => passed).length;
  const stats = breakdown.map(({ key, score, maximum, threshold, passed }) => {
    const card = element("article", "stat-card");
    const value = element("p", "stat-value", score + " ");
    value.append(element("small", "", "/ " + maximum));
    card.append(sectionTag(key), value, element("p", "stat-status", (passed ? "Memenuhi" : "Di bawah") + " ambang " + threshold));
    return card;
  });
  get("result-mode").textContent = mode + " · " + pack.label;
  get("total-score").textContent = total;
  get("max-score").textContent = "/ " + bank.length * 5;
  get("score-status").textContent = met === breakdown.length ? "Memenuhi semua ambang latihan" : "Memenuhi " + met + " dari " + breakdown.length + " ambang latihan";
  get("score-detail").textContent = (bank.length - counts.blank) + " dari " + bank.length + " soal dijawab." + (attempt.expired ? " Waktu simulasi habis." : "");
  get("section-scores").replaceChildren(...stats);
  get("review-filter").value = reviewFilter;
  renderLegend(get("result-legend"), Object.entries(resultStates).map(([key, state]) => [key, state.label + " (" + counts[key] + ")"]));
  renderReviewList();
  show("result", "result-title");
}

function renderReviewList() {
  const bank = questionsFor(result.mode);
  const entries = bank.map((question, index) => ({ question, index }))
    .filter(({ question }) => reviewFilter === "all" || answerState(question, result) === reviewFilter);
  const list = get("review-list");
  const buttons = buildNumberGrid(list, entries, (index) => openQuiz(true, index));
  buttons.forEach((button, index) => markResultButton(button, entries[index].question, result));
  if (!buttons.length) list.append(element("p", "", "Tidak ada soal untuk filter ini."));
}

function downloadResult() {
  if (!result) return;
  const { bank, breakdown, counts, total, mode } = summarize(result);
  const lines = [
    "HASIL LATIHAN SKD CPNS 2026", pack.label + " · " + mode,
    "Skor total: " + total + "/" + bank.length * 5,
    Object.entries(resultStates).map(([key, state]) => state.label + ": " + counts[key]).join(" | "),
    ...(result.expired ? ["Waktu simulasi habis."] : []), "", "RINCIAN SUBTES",
    ...breakdown.map(({ key, score, maximum, threshold, passed }) =>
      key + ": " + score + "/" + maximum + " | " + (passed ? "Memenuhi" : "Di bawah") + " ambang " + threshold),
    "", "RINCIAN JAWABAN",
    ...bank.map((question) => {
      const state = resultStates[answerState(question, result)].label;
      const selected = letters[result.answers[question.id]] ?? "–";
      const key = letters[question.scores.indexOf(5)];
      return question.id + ". " + question.section + " | " + state + " | " + selected + " | Kunci " + key + " | " + points(question, result) + "/5";
    })
  ];
  const file = new Blob(["\uFEFF", lines.join("\r\n"), "\r\n"], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = element("a");
  link.href = url;
  link.download = "hasil-skd-cpns-2026-" + packId + "-" + result.mode.toLowerCase() + ".txt";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 30000);
}

get("home-link").addEventListener("click", () => showHome());
get("pack-select").addEventListener("change", (event) => {
  const selection = event.target.value;
  try {
    profiles.write(packPreferenceKey, selection);
  } catch {
    // Package selection still applies for this page session.
  }
  switchPack(selection);
});
get("download-result").addEventListener("click", downloadResult);
get("result-home").addEventListener("click", () => showHome());
get("guide-button").addEventListener("click", () => guide.showModal());
guide.querySelector("[data-close]").addEventListener("click", () => guide.close());
confirmDialog.addEventListener("close", () => {
  const action = pendingAction;
  pendingAction = null;
  if (confirmDialog.returnValue === "confirm") action?.();
});
get("start-full").addEventListener("click", () => requestStart(data.active?.mode ?? "full"));
get("switch-full").addEventListener("click", () => requestStart("full"));
get("last-result").addEventListener("click", () => showResult(data.last));
get("finish-quiz").addEventListener("click", requestFinish);
get("previous-question").addEventListener("click", () => goToQuestion((reviewing ? reviewIndex : data.active.index) - 1));
get("next-question").addEventListener("click", () => {
  const attempt = reviewing ? result : data.active;
  const next = (reviewing ? reviewIndex : attempt.index) + 1;
  if (next < questionsFor(attempt.mode).length) goToQuestion(next);
  else requestFinish();
});
get("clear-answer").addEventListener("click", () => {
  if (expireIfNeeded()) return;
  delete data.active.answers[activeQuestion().id];
  save();
  renderQuestion();
  get("question-options").querySelector("input").focus();
});
get("flag-answer").addEventListener("click", () => {
  if (expireIfNeeded()) return;
  const attempt = data.active;
  const id = activeQuestion().id;
  const flagged = !attempt.flags.includes(id);
  attempt.flags = flagged ? [...attempt.flags, id] : attempt.flags.filter((item) => item !== id);
  get("flag-answer").setAttribute("aria-pressed", String(flagged));
  save();
  renderGrid(attempt, questionsFor(attempt.mode), attempt.index);
});
get("review-filter").addEventListener("change", (event) => {
  reviewFilter = event.target.value;
  renderReviewList();
});
window.addEventListener("focus", updateTimer);
document.addEventListener("visibilitychange", updateTimer);
window.setInterval(updateTimer, 1000);

const today = new Date();
get("login-birth").max = [today.getFullYear(), today.getMonth() + 1, today.getDate()]
  .map((part) => String(part).padStart(2, "0")).join("-");
get("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const submit = get("sign-in");
  submit.disabled = true;
  get("login-error").textContent = "";
  try {
    const legacyKeys = Object.values(packs).map((item) => item.storageKey);
    await profiles.signIn(get("login-nik").value, get("login-birth").value, legacyKeys);
    get("sign-out").hidden = false;
    switchPack(preferredPack());
    if (view === "home") get("home-title").focus({ preventScroll: true });
  } catch (error) {
    get("login-error").textContent = error instanceof Error ? error.message : "Profil belum bisa dibuka.";
  } finally {
    event.target.reset();
    submit.disabled = false;
  }
});
get("sign-out").addEventListener("click", () => {
  profiles.signOut();
  data = { active: null, last: null };
  result = null;
  reviewing = false;
  delete get("resume-info").dataset.storage;
  get("sign-out").hidden = true;
  show("login", "login-title");
});

buildPracticeCards();
if (profiles.signedIn()) {
  get("sign-out").hidden = false;
  switchPack(preferredPack());
} else {
  show("login");
}

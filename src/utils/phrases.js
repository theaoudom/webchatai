// "My phrases" for /speak: every correction Dom makes is saved in this browser
// (localStorage) and comes back in the daily speaking review until the learner
// says it right three times. No account, no server.

const KEY = 'speak-phrases';
const STREAK_KEY = 'speak-streak';
const MAX = 300;
export const LEARNED_AFTER = 3; // right first time this many times → learned
const INTERVALS = [3, 7]; // days until the next review after the 1st and 2nd right answer

const DAY = 24 * 60 * 60 * 1000;

/** Local calendar day as YYYY-MM-DD. */
export function today(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(day, n) {
  const [y, m, d] = day.split('-').map(Number);
  return today(new Date(y, m - 1, d + n));
}
function daysBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round((new Date(y2, m2 - 1, d2) - new Date(y1, m1 - 1, d1)) / DAY);
}

export function loadPhrases() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch (e) { return []; }
}
function save(list) {
  try { localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX))); } catch (e) { /* storage full or blocked */ }
  return list;
}

/** Status of a phrase on a given day: due | later | learned. */
export function phraseState(p, day = today()) {
  if (p.right >= LEARNED_AFTER) return 'learned';
  return p.due <= day ? 'due' : 'later';
}
export const duePhrases = (list, day = today()) => list.filter((p) => phraseState(p, day) === 'due');

/** "today", "tomorrow", "in 3 days" for the next review. */
export function nextLabel(p, day = today()) {
  const n = daysBetween(day, p.due);
  return n <= 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`;
}
/** "today", "yesterday", "3 days ago" for when it was saved. */
export function agoLabel(p, day = today()) {
  const n = daysBetween(p.saved, day);
  return n <= 0 ? 'today' : n === 1 ? 'yesterday' : n < 7 ? `${n} days ago` : n < 14 ? 'last week' : `${Math.floor(n / 7)} weeks ago`;
}

/**
 * Saves a correction. The first review is tomorrow. A correction already saved
 * (same language and sentence) is not added twice.
 * @param {{lang:string, voice:string, topic:string, asked:string, bad:string, good:string, why:string, explain:string, chars?:boolean}} p
 */
export function addPhrase(p) {
  const list = loadPhrases();
  const k = (s) => s.toLowerCase().replace(/[\p{P}\p{S}\s]/gu, '');
  if (list.some((x) => x.lang === p.lang && k(x.good) === k(p.good))) return list;
  const day = today();
  const item = { ...p, id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, saved: day, due: addDays(day, 1), right: 0 };
  return save([item, ...list]);
}

export function removePhrase(id) {
  return save(loadPhrases().filter((p) => p.id !== id));
}
/** Puts a removed phrase back where it was (Undo). */
export function restorePhrase(p, index) {
  const list = loadPhrases().filter((x) => x.id !== p.id);
  list.splice(Math.min(index, list.length), 0, p);
  return save(list);
}

/**
 * Records a review answer.
 * firstTime = said right on the first try without looking at the answer:
 *   then the next review moves out (3 days, then 7) and after 3 it's learned.
 * Otherwise it comes back tomorrow.
 * @returns {'learned'|string} the outcome label ("learned", "tomorrow", "in 3 days", …)
 */
export function recordReview(id, firstTime) {
  const list = loadPhrases();
  const p = list.find((x) => x.id === id);
  if (!p) return 'tomorrow';
  const day = today();
  if (firstTime) {
    p.right = (p.right || 0) + 1;
    if (p.right >= LEARNED_AFTER) { save(list); return 'learned'; }
    p.due = addDays(day, INTERVALS[p.right - 1] || 7);
  } else {
    p.due = addDays(day, 1);
  }
  save(list);
  return nextLabel(p, day);
}

/* ── practice streak: days in a row with a conversation or a review ── */

export function loadStreak(day = today()) {
  try {
    const s = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null');
    if (!s || !s.last) return 0;
    const gap = daysBetween(s.last, day);
    return gap <= 1 ? s.days : 0;
  } catch (e) { return 0; }
}
export function markPractised(day = today()) {
  try {
    const s = JSON.parse(localStorage.getItem(STREAK_KEY) || 'null');
    let days = 1;
    if (s && s.last) {
      const gap = daysBetween(s.last, day);
      days = gap === 0 ? s.days : gap === 1 ? s.days + 1 : 1;
    }
    localStorage.setItem(STREAK_KEY, JSON.stringify({ last: day, days }));
    return days;
  } catch (e) { return 0; }
}
/** True if the learner already practised today (review or conversation). */
export function practisedToday(day = today()) {
  try { return JSON.parse(localStorage.getItem(STREAK_KEY) || 'null')?.last === day; } catch (e) { return false; }
}

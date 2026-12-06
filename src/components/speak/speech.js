// Browser speech helpers for "Speak with Dom": speech-to-text (Web Speech API)
// and text-to-speech. Client-only.

export function getRecognition() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

/** Says `text` out loud in `voice` (a BCP-47 tag such as ko-KR). */
export function say(text, voice, rate = 1) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch (e) { /* no voices */ }
}

/**
 * Whether this device has a voice for `voice` (e.g. km-KH). Calls back now and again when the
 * browser finishes loading its voices (they load late). Returns a cleanup function.
 */
export function watchVoice(voice, cb) {
  if (typeof window === 'undefined' || !window.speechSynthesis) { cb(false); return () => {}; }
  const base = voice.toLowerCase().split('-')[0];
  const check = () => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return; // not loaded yet
    cb(voices.some((v) => v.lang.toLowerCase().replace('_', '-').split('-')[0] === base));
  };
  check();
  window.speechSynthesis.addEventListener?.('voiceschanged', check);
  return () => window.speechSynthesis.removeEventListener?.('voiceschanged', check);
}

export function stopSaying() {
  try { window.speechSynthesis?.cancel(); } catch (e) { /* none */ }
}

// Comparable form for spotting repeats: no punctuation or spaces, and "I'd" / "I would"
// (and similar) both reduce to the pronoun, so a repeat that switched form still matches.
const key = (s) => s.toLowerCase()
  .replace(/\b(i|you|we|they|he|she|it|that|there|what)'(d|ll|ve|re|s|m)\b/g, '$1')
  .replace(/\b(i|you|we|they|he|she|it|that|there|what) (would|will|have|are|is|am|had)\b/g, '$1')
  .replace(/[\p{P}\p{S}\s]/gu, '');

const words = (s) => s.toLowerCase().replace(/[\p{P}\p{S}]/gu, ' ').split(/\s+/).filter(Boolean);

/** Share of words two phrases have in common, in order (longest common subsequence / longer length). */
function overlap(a, b) {
  const x = words(a);
  const y = words(b);
  if (!x.length || !y.length) return 0;
  const L = Array.from({ length: x.length + 1 }, () => new Array(y.length + 1).fill(0));
  for (let i = x.length - 1; i >= 0; i--) {
    for (let j = y.length - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  }
  return L[0][0] / Math.max(x.length, y.length);
}

/**
 * Joins the recogniser's results into one transcript.
 * Chrome sometimes sends a phrase again: on Android with more words added
 * ("I'd like", "I'd like a coffee"), and sometimes as a second guess of the same
 * words ("an Isla tape please", "an either tape please"). A result that repeats
 * the previous one (same start, or mostly the same words) replaces it instead of
 * being appended.
 */
function joinResults(results, alt = 0) {
  const parts = [];
  const others = []; // { at, text }: a repeat that was dropped, kept as another guess
  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    const t = (r[Math.min(alt, r.length - 1)]?.transcript || '').trim();
    if (!t) continue;
    const at = parts.length - 1;
    const prev = parts[at];
    if (prev === undefined) { parts.push(t); continue; }
    if (key(t).startsWith(key(prev))) parts[at] = t;
    else if (key(prev).startsWith(key(t))) continue;
    else if (words(prev).length >= 3 && overlap(prev, t) >= 0.6) {
      const keep = words(t).length >= words(prev).length ? t : prev;
      others.push({ at, text: keep === t ? prev : t });
      parts[at] = keep;
    } else parts.push(t);
  }
  const join = (list) => list.join(' ').replace(/\s+/g, ' ').trim();
  return { text: join(parts), others: others.map((o) => join(parts.map((p, k) => (k === o.at ? o.text : p)))) };
}

/**
 * Starts listening. Returns the recogniser (call .stop() to finish, .abort() to cancel), or null.
 * onEnd receives every candidate transcript, best guess first (the recogniser's other guesses
 * for the last phrase follow, so a check against a target sentence can pick the closest one).
 */
export function startListening({ lang, onLive, onEnd, onError }) {
  const SR = getRecognition();
  if (!SR) return null;
  stopSaying();
  const rec = new SR();
  rec.lang = lang;
  rec.interimResults = true;
  rec.continuous = true;
  rec.maxAlternatives = 3;
  let results = [];
  rec.onresult = (e) => {
    results = Array.from(e.results);
    onLive?.(joinResults(results).text);
  };
  rec.onerror = (e) => onError?.(e.error);
  rec.onend = () => {
    const finals = results.filter((r) => r.isFinal || r === results[results.length - 1]);
    const best = joinResults(finals);
    const candidates = [];
    const add = (c) => { if (c && !candidates.includes(c)) candidates.push(c); };
    add(best.text);
    best.others.forEach(add);
    for (let alt = 1; alt < 3; alt++) add(joinResults(finals, alt).text);
    onEnd?.(candidates.slice(0, 4), rec);
  };
  try { rec.start(); } catch (e) { return null; }
  return rec;
}

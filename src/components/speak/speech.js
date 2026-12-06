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

export function stopSaying() {
  try { window.speechSynthesis?.cancel(); } catch (e) { /* none */ }
}

// Comparable form for spotting repeats: no punctuation or spaces, and "I'd" / "I would"
// (and similar) both reduce to the pronoun, so a repeat that switched form still matches.
const key = (s) => s.toLowerCase()
  .replace(/\b(i|you|we|they|he|she|it|that|there|what)'(d|ll|ve|re|s|m)\b/g, '$1')
  .replace(/\b(i|you|we|they|he|she|it|that|there|what) (would|will|have|are|is|am|had)\b/g, '$1')
  .replace(/[\p{P}\p{S}\s]/gu, '');

/**
 * Joins the recogniser's results into one transcript.
 * Android Chrome (continuous mode) often sends every phrase again with more
 * words added ("I'd like", "I'd like a coffee"), so a result that repeats the
 * previous one replaces it instead of being appended.
 */
function joinResults(results, alt = 0) {
  const parts = [];
  for (let i = 0; i < results.length; i++) {
    const r = results[i];
    const t = (r[Math.min(alt, r.length - 1)]?.transcript || '').trim();
    if (!t) continue;
    const prev = parts[parts.length - 1];
    if (prev !== undefined && key(t).startsWith(key(prev))) parts[parts.length - 1] = t;
    else if (prev !== undefined && key(prev).startsWith(key(t))) continue;
    else parts.push(t);
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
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
    onLive?.(joinResults(results));
  };
  rec.onerror = (e) => onError?.(e.error);
  rec.onend = () => {
    const finals = results.filter((r) => r.isFinal || r === results[results.length - 1]);
    const best = joinResults(finals);
    const candidates = best ? [best] : [];
    for (let alt = 1; alt < 3; alt++) {
      const c = joinResults(finals, alt);
      if (c && !candidates.includes(c)) candidates.push(c);
    }
    onEnd?.(candidates, rec);
  };
  try { rec.start(); } catch (e) { return null; }
  return rec;
}

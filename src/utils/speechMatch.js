// Checks whether what the learner said (speech recognition text) matches a
// target sentence, for "Say it again" and the daily review on /speak.
// Ignores what speech recognition can't hear or writes in its own way:
// punctuation, capitals, English contractions and small numbers.

import { sentenceDiff } from './sentenceDiff';

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is', "she's": 'she is', "it's": 'it is',
  "that's": 'that is', "there's": 'there is', "what's": 'what is', "where's": 'where is', "who's": 'who is', "here's": 'here is',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'd": 'i would', "you'd": 'you would', "we'd": 'we would', "they'd": 'they would', "he'd": 'he would', "she'd": 'she would',
  "i'll": 'i will', "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot', "won't": 'will not', "isn't": 'is not', "aren't": 'are not',
  "wasn't": 'was not', "weren't": 'were not', "haven't": 'have not', "hasn't": 'has not', "couldn't": 'could not', "wouldn't": 'would not',
  "shouldn't": 'should not', "let's": 'let us',
};
const NUMBERS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

/** Comparable form of a sentence: lower case, no punctuation, contractions and numbers spelled out (English). */
export function matchKey(text, langId, { chars = false } = {}) {
  let t = String(text).toLowerCase().replace(/[’`]/g, "'");
  if (langId === 'en') {
    t = t.replace(/[a-z]+'[a-z]+/g, (w) => CONTRACTIONS[w] || w)
      .replace(/\bcan not\b/g, 'cannot')
      .replace(/\b\d+\b/g, (n) => NUMBERS[+n] || n);
  }
  t = t.replace(/[\p{P}\p{S}]/gu, ' ');
  return chars ? t.replace(/\s+/g, '') : t.replace(/\s+/g, ' ').trim();
}

/**
 * @param {string[]} candidates what the recogniser heard, best guess first
 * @returns {{ok:boolean, said:string, runs:{type:string,text:string}[]}} said = the candidate closest to the target
 */
export function checkSpoken(candidates, target, langId, { chars = false } = {}) {
  const want = matchKey(target, langId, { chars });
  let best = null;
  for (const c of candidates) {
    if (matchKey(c, langId, { chars }) === want) return { ok: true, said: c, runs: [] };
    const runs = sentenceDiff(c, target, { chars });
    const wrong = runs.filter((r) => r.type !== 'same').reduce((n, r) => n + r.text.length, 0);
    if (!best || wrong < best.wrong) best = { said: c, runs, wrong };
  }
  return best ? { ok: false, said: best.said, runs: best.runs } : { ok: false, said: '', runs: [] };
}

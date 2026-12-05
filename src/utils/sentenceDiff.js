// Word (or character) diff between what the learner said and Dom's correction,
// for the "Better way to say it" card on /speak.
//
// Speech recognition drops punctuation and capitals, so tokens are compared
// without them, and punctuation alone is never marked as a mistake.

const norm = (t) => t.toLowerCase().replace(/[\p{P}\p{S}]/gu, '');

function tokenize(text, chars) {
  if (chars) return Array.from(text.replace(/\s+/g, ''));
  return text.trim().split(/\s+/).filter(Boolean);
}

/**
 * @param {string} said
 * @param {string} corrected
 * @param {{chars?: boolean}} [opts] chars: diff per character (Japanese, Chinese)
 * @returns {{type:'same'|'del'|'ins', text:string}[]} runs in display order
 */
export function sentenceDiff(said, corrected, { chars = false } = {}) {
  const a = tokenize(said, chars);
  const b = tokenize(corrected, chars);
  const ka = a.map(norm);
  const kb = b.map(norm);

  // Longest common subsequence table.
  const n = a.length;
  const m = b.length;
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      L[i][j] = ka[i] === kb[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }

  const ops = [];
  let i = 0;
  let j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && ka[i] === kb[j]) { ops.push({ type: 'same', text: b[j] }); i++; j++; }
    else if (j < m && !kb[j]) { ops.push({ type: 'same', text: b[j] }); j++; } // punctuation only
    else if (i < n && !ka[i]) { i++; }
    else if (i < n && (j >= m || L[i + 1][j] >= L[i][j + 1])) { ops.push({ type: 'del', text: a[i] }); i++; }
    else { ops.push({ type: 'ins', text: b[j] }); j++; }
  }

  // Merge neighbours of the same type, and show deletions before insertions.
  const sep = chars ? '' : ' ';
  const runs = [];
  for (let k = 0; k < ops.length;) {
    if (ops[k].type === 'same') {
      let t = ops[k].text; k++;
      while (k < ops.length && ops[k].type === 'same') { t += sep + ops[k].text; k++; }
      runs.push({ type: 'same', text: t });
    } else {
      const del = [];
      const ins = [];
      while (k < ops.length && ops[k].type !== 'same') { (ops[k].type === 'del' ? del : ins).push(ops[k].text); k++; }
      if (del.length) runs.push({ type: 'del', text: del.join(sep) });
      if (ins.length) runs.push({ type: 'ins', text: ins.join(sep) });
    }
  }
  return runs;
}

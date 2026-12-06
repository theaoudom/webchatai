import { NextResponse } from 'next/server';
import { tutorTurn, howToSay } from '../../../service/speakTutor';
import { SPEAK_LEVELS, SPEAK_TOPICS, SPEAK_TURNS, EXPLAIN_LANGUAGES, speakLanguage } from '../../../data/speak';
import { createWindowLimiter, clientKey } from '../../../utils/windowLimiter';

// Fair use: one request per turn, so 80 an hour is about 13 full conversations.
const limit = createWindowLimiter({ max: 80, windowMs: 60 * 60 * 1000 });
const MAX_CHARS = 500;

/**
 * POST /api/speak  { lang, level, topic, explain, history: [{ role: 'tutor'|'learner', text }] }
 * Empty history starts the conversation. Otherwise the last item is what the learner said.
 * → { correction: { ok, corrected, explanation } | null, reply: { text, romanization, translation }, hints, done }
 */
export async function POST(req) {
  let body;
  try { body = await req.json(); } catch (e) { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const lang = speakLanguage(body?.lang);
  const level = SPEAK_LEVELS.includes(body?.level) ? body.level : 'Intermediate';
  const topic = SPEAK_TOPICS.some((t) => t.label === body?.topic) ? body.topic : 'Free talk';
  // Explanations can't be in the language being learnt (Khmer learners get English).
  const explain = EXPLAIN_LANGUAGES.find((e) => e.id === body?.explain && e.id !== lang?.id) || EXPLAIN_LANGUAGES[0];

  // "Say it in Khmer": { mode:'ask', text, asked } → { text, romanization }
  if (body?.mode === 'ask') {
    const text = typeof body.text === 'string' ? body.text.trim() : '';
    const asked = typeof body.asked === 'string' ? body.asked.trim().slice(0, MAX_CHARS) : '';
    if (!lang || !text || text.length > MAX_CHARS) return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    const gate = limit(clientKey(req));
    if (!gate.allowed) return NextResponse.json({ error: 'rate', retryAfter: gate.retryAfter }, { status: 429 });
    try {
      const out = await howToSay({ language: lang.name, level, topic, explainIn: explain.name, romanize: Boolean(lang.romanize), asked, text },
        AbortSignal.any([req.signal, AbortSignal.timeout(30000)]));
      return NextResponse.json(out);
    } catch (error) {
      console.error('Speak ask error:', error.message);
      return NextResponse.json({ error: 'Dom couldn\'t reply.' }, { status: error?.status === 429 || error?.status === 503 ? 503 : 502 });
    }
  }

  const history = Array.isArray(body?.history) ? body.history : null;

  const valid = lang && history && history.length <= SPEAK_TURNS * 2
    && history.every((m, i) => (m?.role === (i % 2 === 0 ? 'tutor' : 'learner')) && typeof m.text === 'string' && m.text.trim() && m.text.length <= MAX_CHARS)
    && (history.length === 0 || history[history.length - 1].role === 'learner');
  if (!valid) return NextResponse.json({ error: 'Invalid conversation' }, { status: 400 });

  const gate = limit(clientKey(req));
  if (!gate.allowed) return NextResponse.json({ error: 'rate', retryAfter: gate.retryAfter }, { status: 429 });

  const learnerTurns = history.filter((m) => m.role === 'learner').length;
  const closing = learnerTurns >= SPEAK_TURNS;

  try {
    const turn = await tutorTurn({
      language: lang.name,
      level,
      topic,
      explainIn: explain.name,
      romanize: Boolean(lang.romanize),
      // Other things speech recognition may have heard, for the learner's latest line only (up to 2).
      history: history.map((m, i) => {
        const alts = i === history.length - 1 && Array.isArray(m.alts)
          ? m.alts.filter((a) => typeof a === 'string' && a.trim() && a.length <= MAX_CHARS).slice(0, 2).map((a) => a.trim()) : [];
        return alts.length ? { role: m.role, text: m.text.trim(), alts } : { role: m.role, text: m.text.trim() };
      }),
      closing,
    }, AbortSignal.any([req.signal, AbortSignal.timeout(30000)]));
    return NextResponse.json({ ...turn, done: closing });
  } catch (error) {
    console.error('Speak API error:', error.message);
    const status = error?.status === 429 || error?.status === 503 ? 503 : 502;
    return NextResponse.json({ error: 'Dom couldn\'t reply.' }, { status });
  }
}

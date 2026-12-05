import { NextResponse } from 'next/server';
import { tutorTurn } from '../../../service/speakTutor';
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
  const explain = EXPLAIN_LANGUAGES.find((e) => e.id === body?.explain) || EXPLAIN_LANGUAGES[0];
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
      history: history.map((m) => ({ role: m.role, text: m.text.trim() })),
      closing,
    }, AbortSignal.any([req.signal, AbortSignal.timeout(30000)]));
    return NextResponse.json({ ...turn, done: closing });
  } catch (error) {
    console.error('Speak API error:', error.message);
    const status = error?.status === 429 || error?.status === 503 ? 503 : 502;
    return NextResponse.json({ error: 'Dom couldn\'t reply.' }, { status });
  }
}

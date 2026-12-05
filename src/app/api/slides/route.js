import { NextResponse } from 'next/server';
import { generateSlideDeck, SLIDES_MIN, SLIDES_MAX } from '../../../service/aiCommands';
import { buildPptx, DECK_STYLES } from '../../../service/slides';
import { SLIDE_LANGUAGES } from '../../../data/slides';
import { createWindowLimiter, clientKey } from '../../../utils/windowLimiter';

// Fair use: 5 decks per person per hour (per server instance, see windowLimiter).
const DECKS_PER_HOUR = 5;
const limit = createWindowLimiter({ max: DECKS_PER_HOUR, windowMs: 60 * 60 * 1000 });

/**
 * POST /api/slides  { topic, count, language, style }
 * → { deck, file (base64 .pptx), filename, size }
 * The deck is returned too so the page can preview the slides without opening the file.
 */
export async function POST(req) {
  let body;
  try { body = await req.json(); } catch (e) { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const topic = typeof body?.topic === 'string' ? body.topic.trim().slice(0, 500) : '';
  if (topic.length < 3) return NextResponse.json({ error: 'Describe your topic in a few words.' }, { status: 400 });
  const count = Math.min(SLIDES_MAX, Math.max(SLIDES_MIN, parseInt(body?.count, 10) || 8));
  const language = SLIDE_LANGUAGES.includes(body?.language) ? body.language : 'English';
  const style = Object.hasOwn(DECK_STYLES, body?.style) ? body.style : 'violet';

  const gate = limit(clientKey(req));
  if (!gate.allowed) {
    return NextResponse.json({ error: 'rate', retryAfter: gate.retryAfter, max: DECKS_PER_HOUR }, { status: 429 });
  }

  try {
    const deck = await generateSlideDeck(topic, { slideCount: count, language, signal: req.signal });
    const { buffer, filename } = await buildPptx(deck, { style });
    return NextResponse.json({
      deck: { title: deck.title, subtitle: deck.subtitle || '', slides: deck.slides },
      file: Buffer.from(buffer).toString('base64'),
      filename,
      size: buffer.length,
    });
  } catch (error) {
    console.error('Slides API error:', error.message);
    return NextResponse.json({ error: 'Dom couldn\'t make these slides.' }, { status: 502 });
  }
}

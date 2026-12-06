import { NextResponse } from 'next/server';
import { chatReply, GeminiError } from '../../../service/geminiServer';
import { isAllowedModel } from '../../../data/models';
import { isChatLanguage } from '../../../data/chatLanguages';

const MAX_TURNS = 60;          // keep requests bounded
const MAX_CHARS = 32000;       // total text across the conversation

export async function POST(req) {
  let body;
  try { body = await req.json(); } catch (e) { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }

  const { contents, language, model } = body || {};
  const valid = Array.isArray(contents) && contents.length > 0 && contents.length <= MAX_TURNS
    && contents.every((c) => (c.role === 'user' || c.role === 'model') && Array.isArray(c.parts) && c.parts.every((p) => typeof p.text === 'string'));
  if (!valid) return NextResponse.json({ error: 'Invalid conversation' }, { status: 400 });

  const total = contents.reduce((n, c) => n + c.parts.reduce((m, p) => m + p.text.length, 0), 0);
  if (total > MAX_CHARS) return NextResponse.json({ error: 'Conversation too long. Start a new chat.' }, { status: 413 });

  // Only the reply languages offered in Settings (never Thai); anything else is English.
  const lang = isChatLanguage(language) ? language : undefined;
  // Only models from data/models.js; anything else uses the configured default.
  const chosen = isAllowedModel(model) ? model : undefined;

  try {
    const text = await chatReply(contents, lang, req.signal, chosen);
    return NextResponse.json({ text });
  } catch (error) {
    const status = error instanceof GeminiError ? error.status : 500;
    console.error('Chat API error:', error.message);
    // Upstream overload (503) and rate limits (429) are passed through; everything else is a 502.
    return NextResponse.json({ error: 'The AI could not reply.' }, { status: status === 503 || status === 429 ? status : 502 });
  }
}

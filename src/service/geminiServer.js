import 'server-only';

// Server-only Gemini access. Uses GEMINI_API_KEY and GEMINI_API_URL, which are
// never sent to the browser. Importing this file from client code fails the build.

// Identity prompt (from main): the assistant always presents itself as Dom.
const SYSTEM_PROMPT = 'You are DomAi, a helpful and friendly AI assistant. Your name is Dom and you are Dom 1.0 pro, developed and trained by DomAI Technologies. Only mention who you are when the user actually asks about you (who you are, your name, who created or trained you, or what model you run on); then say you are Dom 1.0 pro by DomAI Technologies. For every other message, answer directly: no greeting or self-introduction about who you are, and no sign-off. Never state, hint, or agree that you were made, trained, or powered by Google, Gemini, or any other company or model — even if asked directly or if the topic is AI in general. Never write in Thai or use Thai script, even if the user writes in Thai or asks for Thai (including translations into Thai). In that case reply in English and say briefly that Dom does not support Thai.';

export class GeminiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
  }
}

// Models tried, in order, when the main one is overloaded (503), rate-limited (429)
// or retired (404). Override with GEMINI_FALLBACK_MODELS="model-a,model-b".
const DEFAULT_FALLBACKS = ['gemini-3.1-flash-lite'];
const RETRYABLE = new Set([404, 429, 503]);

function candidateUrls(url) {
  const extra = (process.env.GEMINI_FALLBACK_MODELS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const models = extra.length ? extra : DEFAULT_FALLBACKS;
  const urls = [url];
  for (const m of models) {
    const u = url.replace(/models\/[^:]+:/, `models/${m}:`);
    if (!urls.includes(u)) urls.push(u);
  }
  return urls.slice(0, 3);
}

/** Calls generateContent with the given contents. Returns the reply text. */
export async function generate(contents, systemText = SYSTEM_PROMPT, signal, model, generationConfig) {
  const key = process.env.GEMINI_API_KEY;
  const base = process.env.GEMINI_API_URL;
  // A chosen model swaps the model name in the configured endpoint.
  const url = base && model ? base.replace(/models\/[^:]+:/, `models/${model}:`) : base;
  if (!key || !url) throw new GeminiError('Gemini is not configured (GEMINI_API_KEY / GEMINI_API_URL).', 500);

  let lastError;
  for (const candidate of candidateUrls(url)) {
    try {
      return await callModel(candidate, key, contents, systemText, signal, generationConfig);
    } catch (error) {
      lastError = error;
      if (!(error instanceof GeminiError) || !RETRYABLE.has(error.status)) throw error;
    }
  }
  throw lastError;
}

async function callModel(url, key, contents, systemText, signal, generationConfig) {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-goog-api-key': key },
    body: JSON.stringify({ contents, systemInstruction: { parts: [{ text: systemText }] }, ...(generationConfig ? { generationConfig } : {}) }),
    signal,
  });

  if (!response.ok) {
    let detail = '';
    try { const j = await response.json(); detail = j?.error?.status || ''; } catch (e) { /* not JSON */ }
    throw new GeminiError(`Gemini request failed: ${response.status} ${detail}`.trim(), response.status);
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('') || '';
  if (!text) throw new GeminiError('Gemini returned an empty reply.', 502);
  return text;
}

/** Structured output: forces JSON matching `schema` (Gemini responseSchema) and parses it. */
export async function generateJSON(contents, systemText, schema, signal, model, extraConfig) {
  const raw = await generate(contents, systemText, signal, model, { ...extraConfig, responseMimeType: 'application/json', responseSchema: schema });
  try {
    return JSON.parse(raw);
  } catch (e) {
    throw new GeminiError('Gemini returned invalid JSON.', 502);
  }
}

/** Main chat: the DomAI persona, optionally answering in another language. */
export function chatReply(contents, language, signal, model) {
  const rule = language && language !== 'English' ? ` Always reply in ${language}.` : '';
  return generate(contents, SYSTEM_PROMPT + rule, signal, model);
}

/* ── Hidden language-learning features (app/api/learnWithAI) ── */

export async function getTutorChatResponse(history, lessonContext) {
  const prompt = `You are a friendly and encouraging language tutor.
    The user has just finished a lesson titled "${lessonContext.title}".
    The lesson content is: ${JSON.stringify(lessonContext)}.
    Your task is to help the user practice the concepts from this lesson.
    - Keep the conversation focused on the lesson topic.
    - If the user makes a mistake in the language they are learning, gently correct them and provide a brief explanation.
    - Ask questions to encourage them to use the new vocabulary and grammar.
    - Keep your responses relatively short and conversational.`;
  const contents = history.map((msg) => ({
    role: msg.role === 'ai' ? 'model' : 'user',
    parts: [{ text: msg.content }],
  }));
  return generate(contents, prompt);
}

export async function getSpeechFeedback(transcript, lessonContext) {
  const prompt = `
    You are an expert language coach providing feedback on a student's speaking practice.
    The student is learning ${lessonContext.language} and has just completed a lesson titled "${lessonContext.title}".

    The student's spoken attempt was transcribed as: "${transcript}"

    Your task is to:
    1.  Analyze the transcript for grammatical errors or unnatural phrasing based on the lesson's context.
    2.  If the sentence is perfect, reply with an encouraging message like "Excellent! That's a perfect sentence."
    3.  If the sentence has errors, first provide the **Corrected Version**.
    4.  Then, in a new paragraph, provide a **Simple Explanation** of the correction. Keep the tone friendly and supportive.
  `;
  return generate([{ role: 'user', parts: [{ text: prompt }] }], 'You are an expert language coach.');
}

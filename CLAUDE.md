# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Official site: **https://dom-ai.xyz/** (the old get-domai.xyz domain is gone)

"DomAI" (package name `domai`) — a Next.js 15 App Router app (React 19, JavaScript, no TypeScript) that is several products in one codebase, all backed by Google **Gemini**:

1. **Web chat** (`/chat`) — a branded Gemini chat UI; the model choice lives in the chat Settings dialog.
2. **Telegram bot** — reply-to-a-message AI commands (`/ask`, `/fix`, `/translate`, `/slides`, …) served from a webhook route.
3. **AI Slides** (`/slides`) — topic + slide count + language + style → editable `.pptx`. `components/slides/SlidesTool.jsx` → `POST /api/slides` → `aiCommands#generateSlideDeck` (`language` option) + `slides.js#buildPptx` (`style`: violet | light | dark). Returns the deck (for the preview) and the file as base64. 5 decks/hour per IP (`utils/windowLimiter.js`, in-memory).
4. **Speak with Dom** (`/speak`) — spoken language practice: browser Web Speech API (speech-to-text + speech synthesis) in `components/speak/SpeakTutor.jsx`; one `POST /api/speak` per turn → `service/speakTutor.js` (structured JSON: correction of the learner's last line, Dom's next line + romanization/translation, reply hints). Stateless: the browser sends the history. Options in `data/speak.js`; corrections are diffed client-side by `utils/sentenceDiff.js`. Languages to practise: Khmer, Lao, English, Korean, Japanese, Chinese, French, Spanish (**never Thai**, anywhere). Explanations in English or Khmer (not in the language being practised). Uses the fast model (`GEMINI_SPEAK_MODEL` → `GEMINI_BOT_MODEL` → flash-lite), except for **Khmer or Lao** practice and Khmer explanations: those use the main chat model with `thinkingLevel: 'low'`, and fall back to the fast model if it hasn't answered in 12 s (`speakTutor.js#generateFor`) because the main model is often rate-limited or slow. Most devices have no Khmer/Lao voice, so the setup shows a "no voice" note and Dom only writes its replies. 80 requests/hour per IP. No ads, no footer.
   - **My phrases + daily review:** every correction is saved in the browser (`utils/phrases.js`, localStorage `speak-phrases`, streak in `speak-streak`) and comes back in a spoken review (`DailyReview.jsx`, `PhraseBook.jsx`): right first time → 3 days, then 7, then learned after 3; otherwise tomorrow. Answers are checked on the device by `utils/speechMatch.js` (contractions, numbers, the recogniser's other guesses), no AI call.
   - **Say it in Khmer** (`HelpPanel.jsx`): `POST /api/speak` with `mode:"ask"` → `speakTutor.js#howToSay` turns what the learner means (in their explain language) into the target language. Khmer input uses the main model (the fast one misreads it). Counts in the same 80/hour limit.
   - Listening lives in `components/speak/speech.js`: it merges Android Chrome's repeated results and keeps the recogniser's alternative guesses.
5. **Installable app (PWA)** — `src/app/manifest.js` (icons in `public/icons`, shortcuts to Chat/Slides/Speak) + `public/sw.js` (service worker: pages network-first with the saved copy offline, `/_next/static` cache-first, images/fonts stale-while-revalidate, `/offline` fallback precached with its build files; **never** caches `/api/`, `/apk/` or Next RSC requests — bump `VERSION` to drop old caches). The inline `pwaScript` in `layout.js` keeps the browser's install prompt in `window.__domaiInstall` and registers the worker **in production only** (in dev it unregisters any worker, so a local `yarn start` can't serve stale dev files). `/store` (Get the app) shows install / iPhone steps / can't install / installed via `utils/install.js`, with the Android APK as another way. Prototype: `prototype/pwa.html`.
6. **"Learn With Me"** (`/learnWithMe`) — a language-learning app (Korean/English). **Currently hidden:** unlinked, not in the sitemap, `noindex`, and kept in its old look. The browser games (`/games`) are public.

User-facing branding: the assistant is always presented as **"Dom"** / **"Dom-AI"** (e.g. "Dom 1.0 pro, trained by DomAI Technologies"). The underlying Gemini model id is never shown to users — see `src/data/models.js`, which maps real model ids to Dom-branded labels.

## Commands

```bash
yarn dev              # dev server at http://localhost:3000
yarn build            # production build (Vercel uses this)
yarn start            # serve a production build
yarn lint             # ESLint (next/core-web-vitals)
yarn generate-audio   # one-off: regenerate TTS audio via generateAudio.js (gtts)
```

There is **no test suite**. Verify changes by running the app. To exercise the bot backend without Telegram:

```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"type":"ask","message":"How to fix a Kotlin NullPointerException?"}'
```

Note: `next.config.mjs` sets `eslint.ignoreDuringBuilds: true` (ESLint v9 + FlatCompat breaks Vercel builds), so `yarn build` does **not** lint — run `yarn lint` yourself.

## Two distinct Gemini paths (important)

There are **two separate, intentionally different** Gemini integrations. Pick the right one when touching AI code:

- **Web chat** — `src/service/gemini.js` runs in the **browser**: it keeps the module-level `conversationHistory` for the single-user session and POSTs it to **`/api/chat`** (`src/app/api/chat/route.js`). It holds **no key**. The route validates the request and calls `src/service/geminiServer.js` (`import 'server-only'`), which uses `GEMINI_API_KEY` + `GEMINI_API_URL`, swaps in the model chosen from `src/data/models.js` (allow-listed), and falls back to `GEMINI_FALLBACK_MODELS` (default `gemini-3.1-flash-lite`) on 404/429/503. `geminiServer.js` also hosts `getTutorChatResponse` / `getSpeechFeedback` for Learn-With-Me. **Never put a Gemini key in a `NEXT_PUBLIC_` variable**: the previous key was exposed that way and its Google project was suspended.

- **`src/service/aiCommands.js`** — the **stateless, command-driven** path used by the Telegram bot **and** `POST /api/ai/chat`. No shared state, safe per-request in serverless. Defines the `COMMANDS` map (command → system prompt) and `generateAIResponse(type, message, opts)`, plus `generateSlideDeck()`. Uses server-only `GEMINI_API_KEY` and `GEMINI_BOT_MODEL` (default `gemini-3.5-flash-lite`; 2.x/1.x models are not available to the current Google project).

Key prompt-design conventions in `aiCommands.js`:
- Commands with `treatAsData: true` (fix/explain/summarize/translate) wrap the user's text in `"""…"""` delimiters and instruct the model to operate **on** the text rather than answer it — a deliberate prompt-injection guard so "Is it possible to…?" gets corrected/translated, not answered.
- `preserveLength: true` (fix/translate) opts a command **out** of the brevity instruction so the full content is returned.
- `concise` option (set true on the Telegram surface) appends plain-text formatting + brevity instructions, because Telegram does not render Markdown.

## Telegram bot architecture

```
Telegram → POST /api/telegram/webhook → aiCommands (Gemini) → telegram.js → reply
```

- **`src/app/api/telegram/webhook/route.js`** — the orchestrator. Parses commands (`parseCommand` handles `/cmd@BotName` group syntax), pulls content from the **replied-to message** and/or inline text, runs rate-limiting, calls Gemini, and replies. **Always returns HTTP 200** so Telegram never retries; user-facing errors are sent into the chat instead. Verifies `x-telegram-bot-api-secret-token` against `TELEGRAM_WEBHOOK_SECRET`.
- `/translate` shows an inline **language-picker keyboard**; button presses arrive as `callback_query` updates (`handleCallback`) — so the webhook must be registered with `allowed_updates` including `callback_query`.
- `/slides` → `generateSlideDeck()` returns structured JSON (Gemini `responseSchema`), then `src/service/slides.js` renders it to a `.pptx` buffer with `pptxgenjs` (pure-JS mode, no headless browser) and `telegram.js#sendDocument` uploads it. Optional leading count: `/slides 12 <topic>` (clamped to `SLIDES_MIN`–`SLIDES_MAX`).
- `/alarm` → reminders. Serverless has no always-on timer, so instead of a `setTimeout` the webhook parses the request with `src/service/alarms.js#parseAlarm` (Gemini → clean reminder text + absolute fire time, interpreted in `ALARM_TIMEZONE`), then schedules an **Upstash QStash** callback (`src/service/qstash.js`) to `POST /api/telegram/alarm` at the fire time. That route verifies the QStash signature and sends the reminder. QStash holds the pending reminder (no DB). Requires `QSTASH_*` env vars; without them `/alarm` tells the user reminders aren't set up. No `/cancel` yet (would need a chat→messageId store).
- **`src/service/telegram.js`** — Bot API wrapper. `sendMessage` auto-chunks at `MAX_MESSAGE_LENGTH` (4000) and **retries as plain text if Markdown parsing fails**.
- **`src/utils/rateLimiter.js`** — in-memory per-user cooldown + per-minute cap. State is per-process, so on serverless it resets on cold start and is not shared across instances (acceptable anti-spam, not a global limit).

Full setup (BotFather, `setWebhook`, env vars) is documented in `docs/telegram-bot.md`.

## Learn-With-Me / games

- Routes under `src/app/learnWithMe/` (language picker → `[language]` → `lesson/[id]`); games under `src/app/games/`.
- Curriculum content is static JSON: `src/data/korean.json`, `src/data/english.json`, read via `src/service/curriculumService.js`.
- **All user state is client-side `localStorage`** — there is no database. Chat history (`src/service/chatHistory.js`, key `chat-history`), learning progress/streaks/points (`src/service/progressService.js`, key `languageAppProgress`), theme, and model choice all persist only in the browser. Progress changes dispatch a `progressUpdated` window event that components listen for.
- AI tutoring/speech-feedback go through `POST /api/learnWithAI` and `POST /api/learnWithAI/feedback` → `service/gemini.js`.

## Conventions

- **Imports:** `jsconfig.json` defines the `@/*` → `./src/*` alias. UI/page code uses it; the API routes and bot services currently use **relative paths** (`../../../../service/...`). Match the surrounding file.
- **Design system:** the UI is built from the confirmed prototypes in `prototype/` (design source `prototype/design-system.html`, violet + lime; home page `prototype/landing.html`, animated). Its tokens and component classes are copied verbatim into `src/app/globals.css` (unlayered). New UI uses those classes and the components in `src/components/site/`, lucide-react icons (`className="icon"`), and Geist (one family for text and headlines) via `next/font`. Change the look in the prototype first, then port it.
- **Theming:** `src/context/ThemeContext.js` sets `data-theme="light"|"dark"` on `<html>` (default light, storage key `domai-theme`); an inline script in `layout.js` applies it before paint.
- **Legacy UI:** Tailwind CSS v4 is still loaded, but only the game boards (wrapped in `.stage.legacy` by `GameFrame`) and the hidden Learn-With-Me pages (`.legacy` layout) use it. Don't use Tailwind or the old `Header`/`Footer` components in new pages.
- **Ads:** `<AdSlot>` renders only when `NEXT_PUBLIC_ADSENSE_CLIENT` and `NEXT_PUBLIC_ADSENSE_SLOT` are set; keep ads off the chat, game boards and dialogs. The AdSense loader script is in `layout.js`.
- **No Thai, anywhere** (owner's decision): not in any language list (chat reply languages in `src/data/chatLanguages.js`, allow-listed by `/api/chat`; Speak; Slides; Telegram `/translate`), not in copy, and not in replies: both persona prompts (`geminiServer.js#SYSTEM_PROMPT`, `aiCommands.js#BASE_PERSONA`) tell Dom never to write Thai. Offer Lao instead.
- Components live in `src/components/` (`.jsx`); services in `src/service/`; pure helpers in `src/utils/`; static content/data in `src/data/`.
- `app-info-parser` and its native deps are pinned to the server via `serverExternalPackages` in `next.config.mjs` — don't import them into client bundles.

## Environment variables

```bash
GEMINI_API_KEY                # all Gemini calls (server-only)
GEMINI_API_URL                # web chat default endpoint, e.g. .../models/gemini-3.5-flash:generateContent
GEMINI_FALLBACK_MODELS        # optional, comma list tried on 404/429/503 (default gemini-3.1-flash-lite)
GEMINI_BOT_MODEL              # optional, default gemini-3.5-flash-lite
NEXT_PUBLIC_ADSENSE_CLIENT    # optional, enables <AdSlot> units
NEXT_PUBLIC_ADSENSE_SLOT      # optional, default ad slot id
NEXT_PUBLIC_GA_ID             # optional, Google Analytics 4 id (G-…): loads gtag; events via utils/analytics.js#track (never send user text)
NEXT_PUBLIC_CONTACT_EMAIL     # optional, the contact form opens a mailto to this
NEXT_PUBLIC_TELEGRAM_BOT_URL  # optional, e.g. https://t.me/YourBot: shows "Open in Telegram" on /slides
GEMINI_SPEAK_MODEL            # optional, model for /speak turns (default GEMINI_BOT_MODEL, then gemini-3.5-flash-lite)
TELEGRAM_BOT_TOKEN            # bot
TELEGRAM_WEBHOOK_SECRET       # verified on every webhook call
TELEGRAM_COOLDOWN_MS          # optional, default 3000
TELEGRAM_MAX_PER_MINUTE       # optional, default 12

QSTASH_TOKEN                  # /alarm reminders: schedule callbacks (Upstash QStash)
QSTASH_CURRENT_SIGNING_KEY    # /alarm: verify incoming QStash callbacks
QSTASH_NEXT_SIGNING_KEY       # /alarm: signing-key rotation
APP_BASE_URL                  # /alarm: public URL QStash calls back, default https://dom-ai.xyz
ALARM_TIMEZONE                # optional, default Asia/Phnom_Penh
ALARM_MAX_DAYS                # optional, default 30
```

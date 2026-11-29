// Points the Telegram bot's webhook at this site and shows its status.
//
//   node scripts/telegram-webhook.mjs          -> show current webhook status
//   node scripts/telegram-webhook.mjs --set    -> register https://<APP_BASE_URL>/api/telegram/webhook
//
// Reads TELEGRAM_BOT_TOKEN, TELEGRAM_WEBHOOK_SECRET and APP_BASE_URL from the
// environment or .env.local. Never prints the token or the secret.
import fs from 'node:fs';

const env = { ...process.env };
try {
  for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(\w+)\s*=\s*"?([^"]*)"?\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].trim();
  }
} catch { /* no .env.local */ }

const token = env.TELEGRAM_BOT_TOKEN;
const secret = env.TELEGRAM_WEBHOOK_SECRET;
const base = (env.APP_BASE_URL || 'https://dom-ai.xyz').replace(/\/+$/, '');
if (!token) { console.error('TELEGRAM_BOT_TOKEN is not set (add it to .env.local).'); process.exit(1); }

const api = (method, body) => fetch(`https://api.telegram.org/bot${token}/${method}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body || {}),
}).then((r) => r.json());

if (process.argv.includes('--set')) {
  if (!secret) { console.error('TELEGRAM_WEBHOOK_SECRET is not set (add it to .env.local).'); process.exit(1); }
  const res = await api('setWebhook', {
    url: `${base}/api/telegram/webhook`,
    secret_token: secret,
    allowed_updates: ['message', 'callback_query'],
  });
  console.log('setWebhook:', res.ok ? 'OK' : `FAILED - ${res.description}`);
}

const me = await api('getMe');
const info = await api('getWebhookInfo');
if (!me.ok) { console.error('Token rejected by Telegram:', me.description); process.exit(1); }
const w = info.result || {};
console.log('bot:            @' + me.result.username);
console.log('webhook url:    ' + (w.url || '(none)'));
console.log('pending:        ' + (w.pending_update_count ?? 0));
console.log('last error:     ' + (w.last_error_message ? `${w.last_error_message} (${new Date(w.last_error_date * 1000).toISOString()})` : 'none'));
console.log('updates:        ' + (w.allowed_updates || ['(default)']).join(', '));

// Reply languages offered in the web chat's Settings (and accepted by /api/chat).
// Never add Thai: DomAI does not support it anywhere.
export const CHAT_LANGUAGES = ['English', 'Khmer', 'Lao', 'Korean', 'Vietnamese'];

export const isChatLanguage = (l) => CHAT_LANGUAGES.includes(l);

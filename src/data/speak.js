// Options for "Speak with Dom" (shared by the /speak page and POST /api/speak).

// voice = BCP-47 tag for speech recognition and speech synthesis.
// romanize: Dom also returns a romanization of its lines.
// chars: the language is written without spaces, so corrections are diffed per character.
// mainModel: the fast model writes this language badly, so its conversations use the main chat model.
// Khmer and Lao voices are missing on many devices; the page says so and Dom then replies in text only.
export const SPEAK_LANGUAGES = [
  { id: 'km', name: 'Khmer', small: 'ខ្មែរ', glyph: 'ក', tint: 't-sky', voice: 'km-KH', romanize: true, chars: true, mainModel: true },
  { id: 'lo', name: 'Lao', small: 'ລາວ', glyph: 'ລ', tint: 't-mint', voice: 'lo-LA', romanize: true, chars: true, mainModel: true },
  { id: 'en', name: 'English', small: 'US voice', glyph: 'En', tint: 't-violet', voice: 'en-US' },
  { id: 'ko', name: 'Korean', small: '한국어', glyph: '한', tint: 't-pink', voice: 'ko-KR', romanize: true },
  { id: 'ja', name: 'Japanese', small: '日本語', glyph: 'あ', tint: 't-sky', voice: 'ja-JP', romanize: true, chars: true },
  { id: 'zh', name: 'Chinese', small: '普通话', glyph: '中', tint: 't-amber', voice: 'zh-CN', romanize: true, chars: true },
  { id: 'fr', name: 'French', small: 'Français', glyph: 'Fr', tint: 't-mint', voice: 'fr-FR' },
  { id: 'es', name: 'Spanish', small: 'Español', glyph: 'Es', tint: 't-lime', voice: 'es-ES' },
];

export const SPEAK_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];

// icon = lucide-react component name (mapped in the page component).
export const SPEAK_TOPICS = [
  { label: 'Ordering at a café', icon: 'Coffee' },
  { label: 'Free talk', icon: 'MessageCircle' },
  { label: 'Introducing yourself', icon: 'UserRound' },
  { label: 'Job interview', icon: 'Briefcase' },
  { label: 'At the airport', icon: 'Plane' },
  { label: 'Shopping', icon: 'ShoppingBag' },
  { label: 'At the doctor', icon: 'Stethoscope' },
];

export const EXPLAIN_LANGUAGES = [
  { id: 'en', name: 'English', label: 'English' },
  { id: 'km', name: 'Khmer', label: 'Khmer (ខ្មែរ)' },
];

// Things the learner says in one conversation; then Dom closes the scene.
export const SPEAK_TURNS = 6;

export const speakLanguage = (id) => SPEAK_LANGUAGES.find((l) => l.id === id);

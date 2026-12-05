// Options for the /slides tool (shared by the page and POST /api/slides).

export const SLIDE_LANGUAGES = ['English', 'Khmer', 'Korean', 'Japanese', 'Chinese', 'French', 'Spanish'];

// value = DECK_STYLES key in service/slides.js; cls = preview class; swatch = picker colour.
export const SLIDE_STYLES = [
  { value: 'violet', label: 'Violet', cls: '', swatch: '#5B3DF5' },
  { value: 'light', label: 'Clean light', cls: 's-light', swatch: '#FBFAFF' },
  { value: 'dark', label: 'Dark', cls: 's-dark', swatch: '#17123A' },
];

export const SLIDE_EXAMPLES = [
  'The water cycle for grade 7 science',
  'Marketing plan for a small coffee shop',
  'Introduction to Python for beginners',
  'The history of Angkor Wat',
];

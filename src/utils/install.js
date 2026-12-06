// Installing DomAI as an app (PWA), in the browser. The inline script in app/layout.js keeps the
// browser's install prompt in window.__domaiInstall and fires INSTALL_EVENT when it arrives or the
// app gets installed (the prompt can come before React has loaded).
export const INSTALL_EVENT = 'domai-install';
const INSTALLED_KEY = 'domai-installed';

const ua = () => navigator.userAgent;
const isIOS = () => /iPad|iPhone|iPod/.test(ua()) || (/Macintosh/.test(ua()) && navigator.maxTouchPoints > 1);
export const isMacSafari = () => /Macintosh/.test(ua()) && /Safari/.test(ua()) && !/Chrome|Chromium|CriOS|Edg|Firefox|FxiOS/.test(ua());

/** can | ios | no | done */
export function installState() {
  let installed = false;
  try { installed = localStorage.getItem(INSTALLED_KEY) === '1'; } catch (e) { /* private mode */ }
  if (installed || window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) return 'done';
  if (isIOS()) return 'ios';
  // Chromium browsers (Chrome, Edge, Samsung Internet) can install; Safari on a Mac adds to the Dock.
  if (window.__domaiInstall || 'BeforeInstallPromptEvent' in window || isMacSafari()) return 'can';
  return 'no';
}

/** Shows the browser's install prompt. → 'accepted' | 'dismissed' | 'unavailable' (no prompt to show) */
export async function promptInstall() {
  const prompt = window.__domaiInstall;
  if (!prompt) return 'unavailable';
  window.__domaiInstall = null; // a prompt can only be used once
  prompt.prompt();
  const { outcome } = await prompt.userChoice;
  if (outcome === 'accepted') { try { localStorage.setItem(INSTALLED_KEY, '1'); } catch (e) { /* */ } }
  return outcome;
}

// Web app manifest (served at /manifest.webmanifest): lets browsers install DomAI as an app.
// Icons are in public/icons (any = rounded logo, maskable = full-bleed for Android's icon shapes).
export default function manifest() {
  return {
    id: '/',
    name: 'DomAI',
    short_name: 'DomAI',
    description: 'Free AI chat, AI Slides, Speak with Dom and games, in one app.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#FBFAFF',
    theme_color: '#FBFAFF',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    // Press and hold the app icon.
    shortcuts: [
      { name: 'New chat', url: '/chat', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Make slides', url: '/slides', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Speak with Dom', url: '/speak', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  };
}

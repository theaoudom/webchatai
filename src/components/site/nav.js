// Which top-level section a path belongs to (drives aria-current in the header and tab bar).
const MORE = ['/more', '/about', '/faq', '/features', '/use-cases', '/contact', '/privacy', '/terms', '/store'];

export function sectionOf(pathname = '/') {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/chat')) return 'chat';
  if (pathname.startsWith('/slides')) return 'slides';
  if (pathname.startsWith('/speak')) return 'speak';
  if (pathname.startsWith('/games')) return 'games';
  if (pathname.startsWith('/blog')) return 'blog';
  if (MORE.some((p) => pathname.startsWith(p))) return 'more';
  return '';
}

// Hidden language-learning pages keep their own old chrome.
export function isLegacyPath(pathname = '/') {
  return pathname.startsWith('/learnWithMe');
}

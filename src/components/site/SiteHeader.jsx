'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Sun, MessageCircle, Presentation, Mic, Gamepad2, Newspaper } from 'lucide-react';
import Logo from './Logo';
import { sectionOf, isLegacyPath } from './nav';
import { useTheme } from '../../context/ThemeContext';

const NAV = [
  { href: '/chat', sec: 'chat', label: 'Chat', Icon: MessageCircle },
  { href: '/slides', sec: 'slides', label: 'Slides', Icon: Presentation, isNew: true },
  { href: '/speak', sec: 'speak', label: 'Speak', Icon: Mic, isNew: true },
  { href: '/games', sec: 'games', label: 'Games', Icon: Gamepad2 },
  { href: '/blog', sec: 'blog', label: 'Blog', Icon: Newspaper },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  if (isLegacyPath(pathname)) return null;
  const sec = sectionOf(pathname);

  return (
    <header className={`topbar ${sec === 'home' ? 'topbar-night' : 'has-border'}`}>
      <div className="container topbar-in" style={{ maxWidth: 'none' }}>
        <Logo aria-label="DomAI home" />
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={sec === n.sec ? 'page' : undefined}>
              <n.Icon className="icon" aria-hidden="true" />{n.label}{n.isNew && <span className="nav-new">New</span>}
            </Link>
          ))}
        </nav>
        <div className="top-actions">
          <button className="btn btn-ghost btn-icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            {theme === 'dark' ? <Sun className="icon" /> : <Moon className="icon" />}
          </button>
          <Link className="btn btn-secondary btn-sm hide-sm get-app" href="/store">Get the app</Link>
          {sec !== 'chat' && <Link className="btn btn-primary btn-sm hide-sm" href="/chat">New chat</Link>}
        </div>
      </div>
    </header>
  );
}

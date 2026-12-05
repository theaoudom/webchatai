'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Presentation, Mic, Gamepad2, Menu } from 'lucide-react';
import { sectionOf, isLegacyPath } from './nav';

const TABS = [
  { href: '/chat', sec: 'chat', label: 'Chat', Icon: MessageCircle },
  { href: '/slides', sec: 'slides', label: 'Slides', Icon: Presentation },
  { href: '/speak', sec: 'speak', label: 'Speak', Icon: Mic },
  { href: '/games', sec: 'games', label: 'Games', Icon: Gamepad2 },
  { href: '/more', sec: 'more', label: 'More', Icon: Menu },
];

export default function TabBar() {
  const pathname = usePathname();
  if (isLegacyPath(pathname)) return null;
  const sec = sectionOf(pathname);
  return (
    <nav className="tabbar" aria-label="Mobile">
      <div className="tabbar-in five">
        {TABS.map(({ href, sec: s, label, Icon }) => (
          <Link key={href} href={href} aria-current={sec === s ? 'page' : undefined}><Icon className="icon" />{label}</Link>
        ))}
      </div>
    </nav>
  );
}

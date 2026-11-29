'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, Gamepad2, Newspaper, Menu } from 'lucide-react';
import { sectionOf, isLegacyPath } from './nav';

const TABS = [
  { href: '/chat', sec: 'chat', label: 'Chat', Icon: MessageCircle },
  { href: '/games', sec: 'games', label: 'Games', Icon: Gamepad2 },
  { href: '/blog', sec: 'blog', label: 'Blog', Icon: Newspaper },
  { href: '/more', sec: 'more', label: 'More', Icon: Menu },
];

export default function TabBar() {
  const pathname = usePathname();
  if (isLegacyPath(pathname)) return null;
  const sec = sectionOf(pathname);
  return (
    <nav className="tabbar" aria-label="Mobile">
      <div className="tabbar-in">
        {TABS.map(({ href, sec: s, label, Icon }) => (
          <Link key={href} href={href} aria-current={sec === s ? 'page' : undefined}><Icon className="icon" />{label}</Link>
        ))}
      </div>
    </nav>
  );
}

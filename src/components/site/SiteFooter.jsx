'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { sectionOf, isLegacyPath } from './nav';

export default function SiteFooter() {
  const pathname = usePathname();
  // The chat page is full-height and has no footer; the Speak tutor has none either (its voice dock sits at the bottom).
  if (isLegacyPath(pathname) || sectionOf(pathname) === 'chat' || sectionOf(pathname) === 'speak') return null;

  return (
    <footer className="footer" style={sectionOf(pathname) === 'home' ? { marginTop: 0 } : undefined}>
      <div className="container">
        <div className="footer-grid">
          <div className="stack gap3">
            <Logo />
            <p style={{ maxWidth: '30ch' }}>An AI assistant for questions, writing and ideas, plus games for when you need a break.</p>
          </div>
          <div><h5>Product</h5><ul><li><Link href="/chat">Chat</Link></li><li><Link href="/slides">AI Slides</Link></li><li><Link href="/speak">Speak with Dom</Link></li><li><Link href="/games">Games</Link></li><li><Link href="/store">Android app</Link></li></ul></div>
          <div><h5>Resources</h5><ul><li><Link href="/blog">Blog</Link></li><li><Link href="/blog/prompt-engineering-guide">Prompt guide</Link></li><li><Link href="/features">Features</Link></li><li><Link href="/use-cases">Use cases</Link></li><li><Link href="/faq">FAQ</Link></li></ul></div>
          <div><h5>Company</h5><ul><li><Link href="/about">About</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/privacy">Privacy Policy</Link></li><li><Link href="/terms">Terms of Service</Link></li></ul></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DomAI. All rights reserved.</span><span>Made with care</span></div>
      </div>
    </footer>
  );
}

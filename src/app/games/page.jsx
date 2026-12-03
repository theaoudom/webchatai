import Link from 'next/link';
import GamesGrid from '../../components/site/GamesGrid';
import AdSlot from '../../components/site/AdSlot';
import { games } from '../../data/games';

export const metadata = {
  alternates: { canonical: '/games' },
  title: 'Games · DomAI',
  description: 'Quick games you can play in the browser: Memory Card Flip, Word Weave, Typing Rush, and classics against the AI.',
};

export default function GamesPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">Games</p>
        <h1>Take a break</h1>
        <p className="lead">Quick games you can play in the browser. Some test your memory and speed, others pit you against the AI.</p>
      </div>
      <GamesGrid games={games} />
      <AdSlot />
      <div className="grid g2" style={{ gap: 40 }}>
        <div><h3 style={{ marginBottom: 8 }}>Why short games help</h3><p className="muted">A five-minute game is a real break: it gives your brain something different to focus on, so you come back to work refreshed.</p></div>
        <div><h3 style={{ marginBottom: 8 }}>Playing on a phone?</h3><p className="muted">Every game works in a mobile browser. The Android app gives you a full-screen version.</p><Link href="/store" style={{ display: 'inline-block', marginTop: 8 }}>Get the app →</Link></div>
      </div>
    </div>
  );
}

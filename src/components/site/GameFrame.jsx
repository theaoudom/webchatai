import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { GameCard } from './Cards';
import { games, getGame } from '../../data/games';

/**
 * Page around a game. The board itself is the existing game component, unchanged,
 * shown on its original dark background inside the `.legacy` stage.
 */
export default function GameFrame({ id, children }) {
  const g = getGame(id);
  const others = games.filter((x) => x.id !== id).slice(0, 3);
  return (
    <div className="container page">
      <Link className="back" href="/games"><ArrowLeft className="icon" />All games</Link>
      <div style={{ marginBottom: 24 }}>
        <span className="badge">{g.tag}</span>
        <h1 style={{ marginTop: 12 }}>{g.title}</h1>
        <p className="muted" style={{ marginTop: 6 }}>{g.description}</p>
      </div>
      <div className="stage legacy">{children}</div>
      <div className="grid g2" style={{ marginTop: 40, gap: 40 }}>
        <div><h3 style={{ marginBottom: 8 }}>How to play</h3><p className="muted">{g.howTo || g.description}</p></div>
        <div><h3 style={{ marginBottom: 8 }}>Playing on a phone?</h3><p className="muted">This game works in your mobile browser. The Android app gives you a full-screen version.</p><Link href="/store" style={{ display: 'inline-block', marginTop: 8 }}>Get the app →</Link></div>
      </div>
      <div className="section-head" style={{ marginTop: 56 }}><h2>More games</h2><Link href="/games">All games →</Link></div>
      <div className="grid g3">{others.map((o) => <GameCard key={o.id} game={o} />)}</div>
    </div>
  );
}

export function gameMetadata(id) {
  const g = getGame(id);
  return { title: `${g.title} · DomAI`, description: g.description };
}

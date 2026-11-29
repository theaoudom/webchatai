import Link from 'next/link';
import { MessageCircle, Gamepad2, ShieldCheck } from 'lucide-react';
import HomeHero from '../components/site/HomeHero';
import AdSlot from '../components/site/AdSlot';
import { GameCard, PostRow } from '../components/site/Cards';
import { games } from '../data/games';
import { posts } from '../data/posts';

export const metadata = {
  title: 'DomAI: free AI chat assistant and browser games',
  description: 'Ask DomAI anything: questions, explanations, writing help, code and plans. Free, no account needed. Plus quick browser games for your breaks.',
};

export default function Home() {
  const featured = [...games.slice(3), games[0]];
  return (
    <div className="container">
      <HomeHero />

      <section>
        <div className="section-head"><h2>Take a break</h2><Link href="/games">All games →</Link></div>
        <div className="grid g4">{featured.map((g) => <GameCard key={g.id} game={g} />)}</div>
      </section>

      <AdSlot />

      <section>
        <div className="section-head"><h2>From the blog</h2><Link href="/blog">All articles →</Link></div>
        {posts.slice(0, 3).map((p) => <PostRow key={p.slug} post={p} />)}
      </section>

      <section style={{ marginTop: 80 }}>
        <p className="eyebrow">About DomAI</p>
        <h2 style={{ margin: '12px 0 32px', maxWidth: '24ch', fontSize: 'clamp(26px,4vw,36px)' }}>A simple AI assistant, and a few good games for the breaks in between.</h2>
        <div className="grid g3" style={{ gap: 32 }}>
          <div className="feature"><MessageCircle className="icon" /><h3>Ask anything</h3><p>Questions, explanations, writing help, code and plans. DomAI replies in seconds with clear, formatted answers.</p></div>
          <div className="feature"><Gamepad2 className="icon" /><h3>Play in the browser</h3><p>Six quick games, from Memory Card Flip to Connect Four against the AI. Nothing to install.</p></div>
          <div className="feature"><ShieldCheck className="icon" /><h3>Private by default</h3><p>No sign-up. Your chat history is saved in your browser, and you can delete it any time.</p></div>
        </div>
      </section>
    </div>
  );
}

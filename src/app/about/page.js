import Link from 'next/link';
import { Target, Sparkles, Lock } from 'lucide-react';
import AdSlot from '../../components/site/AdSlot';

export const metadata = {
  alternates: { canonical: '/about' },
  title: 'About Us - DomAI',
  description: 'DomAI is a free AI assistant for everyday questions, writing and ideas, with a few simple games for when you need a break.',
};

export default function AboutPage() {
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">About</p>
        <h1 className="display" style={{ fontSize: 'clamp(40px,6vw,64px)' }}>Helpful AI, <em>without the noise.</em></h1>
        <p className="lead" style={{ marginTop: 16 }}>DomAI is a free AI assistant for everyday questions, writing and ideas, with a few simple games for when you need a break.</p>
      </div>
      <div className="grid g3" style={{ gap: 32 }}>
        <div className="feature"><Target className="icon" /><h3>Our mission</h3><p>Make a capable AI assistant free and easy for anyone with a browser or an Android phone.</p></div>
        <div className="feature"><Sparkles className="icon" /><h3>What we do</h3><p>An AI chat powered by a large language model, browser games, and articles about using AI well.</p></div>
        <div className="feature"><Lock className="icon" /><h3>How we work</h3><p>No account needed. Your chat history stays in your browser unless you delete it.</p></div>
      </div>
      <AdSlot />
      <div className="panel-soft" style={{ textAlign: 'center', padding: '48px 24px' }}>
        <h2>Have an idea or found a bug?</h2>
        <p className="muted" style={{ margin: '10px auto 24px', maxWidth: '46ch' }}>We read every message.</p>
        <Link className="btn btn-primary" href="/contact">Contact us</Link>
      </div>
    </div>
  );
}

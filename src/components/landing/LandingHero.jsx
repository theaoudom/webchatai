'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PenLine, Lightbulb, Code, ListChecks, Presentation, Mic } from 'lucide-react';
import PromptBox from '../site/PromptBox';
import { STARTERS, PENDING_KEY } from '../site/starters';
import ParticleField from './ParticleField';
import DemoWindow from './DemoWindow';

const ICONS = { 'pen-line': PenLine, lightbulb: Lightbulb, code: Code, 'list-checks': ListChecks };

export default function LandingHero() {
  const [text, setText] = useState('');
  const box = useRef(null);
  const router = useRouter();

  // Hand the first message to the chat page without putting it in the URL.
  const start = (v) => {
    try { sessionStorage.setItem(PENDING_KEY, v); } catch (e) { /* storage blocked */ }
    router.push('/chat');
  };

  return (
    <div className="night">
      <div className="orbs" aria-hidden="true"><span className="o1" /><span className="o2" /><span className="o3" /><span className="o4" /></div>
      <ParticleField />
      <section className="hx container">
        <a className="hx-pill fade-up" style={{ animationDelay: '.1s', textDecoration: 'none' }} href="#tools"><b>New</b>AI Slides and speaking practice are here →</a>
        <h1 aria-label="Think it. Ask it. Done.">
          <span className="w" style={{ animationDelay: '.25s' }}>Think</span>{' '}
          <span className="w" style={{ animationDelay: '.38s' }}>it.</span>{' '}
          <span className="w" style={{ animationDelay: '.51s' }}>Ask</span>{' '}
          <span className="w" style={{ animationDelay: '.64s' }}>it.</span>{' '}
          <em className="w" style={{ animationDelay: '.85s' }}>Done.</em>
        </h1>
        <p className="lead fade-up" style={{ animationDelay: '1s' }}>Ask anything, turn any topic into a PowerPoint, or practise English and Korean out loud with instant corrections. Free, right in your browser.</p>
        <div className="hx-prompt fade-up" style={{ animationDelay: '1.15s' }}>
          <PromptBox ref={box} big value={text} onChange={setText} onSubmit={start} />
          <div className="chips">
            {STARTERS.map(([label, icon, prompt]) => {
              const Icon = ICONS[icon];
              return (
                <button key={label} className="chip" onClick={() => { setText(prompt); if (box.current) box.current.focus(); }}>
                  <Icon className="icon" />{label}
                </button>
              );
            })}
          </div>
          <p className="hx-fine">Press Enter to start a chat. DomAI can make mistakes, so check important information.</p>
          <div className="hx-tools">
            <Link className="btn btn-secondary" href="/slides"><Presentation className="icon" />Make slides <b>New</b></Link>
            <Link className="btn btn-secondary" href="/speak"><Mic className="icon" />Practise speaking <b>New</b></Link>
          </div>
        </div>
        <DemoWindow />
      </section>
    </div>
  );
}

'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PenLine, Lightbulb, Code, ListChecks } from 'lucide-react';
import PromptBox from './PromptBox';
import { STARTERS, PENDING_KEY } from './starters';

const ICONS = { 'pen-line': PenLine, lightbulb: Lightbulb, code: Code, 'list-checks': ListChecks };

export default function HomeHero() {
  const [text, setText] = useState('');
  const box = useRef(null);
  const router = useRouter();

  // Hand the first message to the chat page without putting it in the URL.
  const start = (v) => {
    try { sessionStorage.setItem(PENDING_KEY, v); } catch (e) { /* storage blocked */ }
    router.push('/chat');
  };

  return (
    <section className="home-hero glow">
      <h1 className="display">What can I help with?</h1>
      <PromptBox ref={box} big value={text} onChange={setText} onSubmit={start} />
      <div className="chips">
        {STARTERS.map(([label, icon, prompt]) => {
          const Icon = ICONS[icon];
          return (
            <button key={label} className="chip" onClick={() => { setText(prompt); box.current && box.current.focus(); }}>
              <Icon className="icon" />{label}
            </button>
          );
        })}
      </div>
      <p className="fine">Free to use. No account needed. Your chats stay on this device.</p>
    </section>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { AiMark } from '../site/Logo';

// Sample conversations shown in the hero demo (illustrative, not live AI output).
const DEMO = {
  code: {
    side: 0, q: 'How do I reverse a string in JavaScript?', a: [
      ['p', 'Split it into characters, reverse, then join:'],
      ['code', 'const reversed = [..."hello"].reverse().join("");\n// "olleh"'],
      ['p', 'Using [...str] keeps emoji in one piece.'],
    ],
  },
  write: {
    side: 1, q: 'Write a short, friendly email asking for Friday off', a: [
      ['p', '<b>Subject:</b> Request for Friday off'],
      ['p', 'Hi Dara, could I take this Friday off? My tasks will be done by Thursday and Sokha can cover anything urgent.'],
      ['p', 'Thanks for considering it! Best, Vanna'],
    ],
  },
  plan: {
    side: 2, q: 'Plan a 3-day trip to Siem Reap on a small budget', a: [
      ['p', '<b>Day 1:</b> Sunrise at Angkor Wat, then Angkor Thom and Bayon.'],
      ['p', '<b>Day 2:</b> Ta Prohm early, Banteay Srei, Old Market at night.'],
      ['p', '<b>Day 3:</b> Tonlé Sap floating village and Pub Street cafés.'],
    ],
  },
};
const ORDER = ['code', 'write', 'plan'];
const SIDE = ['Reverse a string in JS', 'Email asking for Friday off', 'Siem Reap trip plan', 'How vaccines work'];

export default function DemoWindow() {
  const [tab, setTab] = useState('code');
  const qRef = useRef(null);
  const aRef = useRef(null);
  const demoRef = useRef(null);
  const timer = useRef(null);
  const gen = useRef(0);

  // Types the question, then streams the answer, then moves on to the next tab.
  useEffect(() => {
    const my = ++gen.current;
    const d = DEMO[tab];
    const qEl = qRef.current; const aEl = aRef.current;
    clearTimeout(timer.current);
    qEl.textContent = ''; aEl.innerHTML = '';
    const next = (fn, ms) => { timer.current = setTimeout(() => { if (my === gen.current) fn(); }, ms); };

    const streamA = (n) => {
      if (n >= d.a.length) { next(() => setTab(ORDER[(ORDER.indexOf(tab) + 1) % ORDER.length]), 3800); return; }
      const [kind, text] = d.a[n];
      if (kind === 'code') {
        const el = document.createElement('div'); el.className = 'codeblock';
        el.innerHTML = '<div class="codeblock-head"><span>javascript</span></div><pre></pre>';
        aEl.appendChild(el);
        const pre = el.querySelector('pre'); let j = 0;
        const t = () => { pre.textContent = text.slice(0, (j += 3)); if (j < text.length) next(t, 16); else next(() => streamA(n + 1), 200); };
        t();
      } else {
        const el = document.createElement('p'); aEl.appendChild(el);
        const words = text.split(' '); let w = 0;
        const t = () => { w += 1; el.innerHTML = words.slice(0, w).join(' ') + (w < words.length ? '<span class="caret"></span>' : ''); if (w < words.length) next(t, 45); else next(() => streamA(n + 1), 180); };
        t();
      }
    };
    let i = 0;
    const typeQ = () => { i += 1; qEl.textContent = d.q.slice(0, i); if (i < d.q.length) next(typeQ, 28); else next(() => streamA(0), 450); };
    typeQ();
    return () => clearTimeout(timer.current);
  }, [tab]);

  // After the entrance animation, the window tilts toward the mouse.
  useEffect(() => {
    const demo = demoRef.current;
    const host = demo && demo.closest('.night');
    if (!demo || !host) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ready = false;
    const settle = setTimeout(() => { ready = true; demo.style.animation = 'none'; demo.style.opacity = 1; demo.style.transform = 'none'; }, 2400);
    const onMove = (e) => {
      if (!ready || reduce) return;
      const r = demo.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5;
      demo.style.transform = `rotateY(${(x * 6).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`;
    };
    const onLeave = () => { if (ready) demo.style.transform = 'none'; };
    host.addEventListener('mousemove', onMove); host.addEventListener('mouseleave', onLeave);
    return () => { clearTimeout(settle); host.removeEventListener('mousemove', onMove); host.removeEventListener('mouseleave', onLeave); };
  }, []);

  const d = DEMO[tab];
  return (
    <div className="demo-wrap">
      <div className="demo" ref={demoRef} aria-label="DomAI demo">
        <div className="demo-bar"><i /><i /><i />
          <div className="demo-tabs">
            {ORDER.map((k) => <button key={k} aria-pressed={tab === k} onClick={() => setTab(k)}>{k[0].toUpperCase() + k.slice(1)}</button>)}
          </div>
        </div>
        <div className="demo-body">
          <div className="demo-side">{SIDE.map((s, i) => <span key={s} className={i === d.side ? 'on' : ''}>{s}</span>)}</div>
          <div className="demo-main">
            <div className="msg-user" ref={qRef} />
            <div className="msg-ai"><AiMark /><div className="ai-body" ref={aRef} /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

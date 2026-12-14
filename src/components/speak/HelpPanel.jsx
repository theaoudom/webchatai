'use client';

import { useRef, useState } from 'react';
import { X, Volume2, Snail, Mic, ArrowUp } from 'lucide-react';
import { useToast } from '../site/Toast';
import { startListening, say } from './speech';
import { track } from '../../utils/analytics';

const HELP_VOICE = { km: 'km-KH', en: 'en-US' };

/**
 * The conversation's help panel: "Ideas" (Dom's reply hints) and "Say it in Khmer/English"
 * (type or say what you mean in your language → how to say it in the language you practise).
 */
export default function HelpPanel({ hints, lang, explain, explainName, asked, level, topic, onClose, onSayNow }) {
  const toast = useToast();
  const canAsk = lang.id !== explain; // no point when you'd "say it in" the language you're practising
  const [tab, setTab] = useState(canAsk && !hints.length ? 'ask' : 'ideas');
  const [text, setText] = useState('');
  const [state, setState] = useState('idle'); // idle | listening | loading | error
  const [answer, setAnswer] = useState(null); // { text, romanization }
  const recRef = useRef(null);
  const km = explain === 'km';

  async function ask(q) {
    const t = (q ?? text).trim();
    if (!t || state === 'loading') return;
    setState('loading');
    setAnswer(null);
    try {
      const res = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'ask', lang: lang.id, level, topic, explain, asked, text: t }),
      });
      const data = await res.json().catch(() => ({}));
      track('speak_how_to_say', { practice_language: lang.id, explain, ok: res.ok && !!data.text });
      if (!res.ok || !data.text) throw new Error(res.status === 429 ? 'rate' : 'reply');
      setAnswer(data);
      setState('idle');
      say(data.text, lang.voice);
    } catch (e) {
      setState('idle');
      toast(e.message === 'rate' ? 'You\'ve talked a lot this hour. Take a short break, then try again.' : 'Dom couldn\'t reply. Check your connection and try again.');
    }
  }

  function micAsk() {
    if (state === 'listening') { try { recRef.current?.stop(); } catch (e) { /* */ } return; }
    const rec = startListening({
      lang: HELP_VOICE[explain] || 'en-US',
      onLive: setText,
      onError: (err) => {
        if (err === 'not-allowed' || err === 'service-not-allowed') toast('Microphone blocked. Type it instead.');
        else if (err === 'language-not-supported') toast(`This browser can't listen in ${explainName}. Type it instead.`);
      },
      onEnd: (candidates, r) => {
        if (recRef.current !== r) return;
        recRef.current = null;
        setState('idle');
        if (candidates[0]) { setText(candidates[0]); ask(candidates[0]); }
      },
    });
    if (!rec) { toast('Voice input isn\'t available in this browser. Type it instead.'); return; }
    recRef.current = rec;
    setText('');
    setState('listening');
  }

  return (
    <div className="help-panel">
      <div className="help-head">
        {canAsk ? (
          <>
            <div className="seg">
              <button type="button" aria-pressed={tab === 'ideas'} onClick={() => setTab('ideas')}>Ideas</button>
              <button type="button" aria-pressed={tab === 'ask'} onClick={() => setTab('ask')}>Say it in {explainName}</button>
            </div>
            <span style={{ flex: 1 }} />
          </>
        ) : <p className="eyebrow">You could say</p>}
        <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Close help" onClick={onClose}><X className="icon" /></button>
      </div>

      {tab === 'ideas' ? (
        <div className="hints">
          {hints.length ? hints.map((h) => <button key={h} type="button" className="chip" onClick={() => say(h, lang.voice)}><Volume2 className="icon" />{h}</button>)
            : <p className="help-sub" style={{ margin: 0 }}>No ideas for this turn.</p>}
        </div>
      ) : (
        <>
          {asked && <p className="help-q">Dom asked: <span lang={lang.voice}>“{asked}”</span></p>}
          <p className="help-sub">Don&apos;t know how to say it? Say or type it in {explainName}. Dom shows you how to say it in {lang.name}, then you say it.</p>
          <form className="ask-row" onSubmit={(e) => { e.preventDefault(); ask(); }}>
            <input
              className={`input${km ? ' km' : ''}`}
              lang={km ? 'km' : 'en'}
              value={text}
              maxLength={500}
              autoComplete="off"
              placeholder={state === 'listening' ? `Listening in ${explainName}…` : km ? 'ឧ. ខ្ញុំចង់បានកាហ្វេទឹកកក…' : 'e.g. One iced coffee, please'}
              onChange={(e) => setText(e.target.value)}
            />
            <button className={`btn ${state === 'listening' ? 'btn-primary' : 'btn-secondary'} btn-icon`} type="button" aria-label={`Say it in ${explainName}`} onClick={micAsk}><Mic className="icon" /></button>
            <button className="btn btn-primary btn-icon" type="submit" aria-label="Show me how to say it" disabled={!text.trim() || state === 'loading'}><ArrowUp className="icon" /></button>
          </form>
          {state === 'loading' && <div className="checking" style={{ marginTop: 12 }}><span className="typing"><i /><i /><i /></span>Dom is working out how to say it…</div>}
          {answer && (
            <div className="ask-out">
              <p className="eyebrow">In {lang.name}</p>
              <div className="tl" lang={lang.voice}>{answer.text}</div>
              {answer.romanization && <div className="ai-rom">{answer.romanization}</div>}
              <div className="fix-acts">
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => say(answer.text, lang.voice)}><Volume2 className="icon" />Hear it</button>
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => say(answer.text, lang.voice, 0.7)}><Snail className="icon" />Slower</button>
              </div>
              <button className="btn btn-primary btn-sm" type="button" style={{ marginTop: 8 }} onClick={() => onSayNow(answer.text)}><Mic className="icon" />Now you say it</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

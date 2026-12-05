'use client';

import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import {
  Mic, MicOff, Square, Keyboard, Lightbulb, ArrowLeft, ArrowUp, Volume2, Snail, Sparkles, CheckCircle2,
  Copy, PartyPopper, WifiOff, Info, RotateCcw, Coffee, MessageCircle, UserRound, Briefcase, Plane, ShoppingBag, Stethoscope,
} from 'lucide-react';
import Modal from '../site/Modal';
import { useToast } from '../site/Toast';
import { SPEAK_LANGUAGES, SPEAK_LEVELS, SPEAK_TOPICS, EXPLAIN_LANGUAGES, SPEAK_TURNS, speakLanguage } from '../../data/speak';
import { sentenceDiff } from '../../utils/sentenceDiff';

const TOPIC_ICONS = { Coffee, MessageCircle, UserRound, Briefcase, Plane, ShoppingBag, Stethoscope };
const HISTORY_KEY = 'speak-history';

function AiMark() {
  return (
    <div className="ai-mark"><svg viewBox="0 0 32 32"><path d="M10 9h5.5a7 7 0 0 1 0 14H10Z" fill="none" stroke="var(--text)" strokeWidth="3" strokeLinejoin="round" /><circle cx="25" cy="25" r="4" fill="var(--accent)" /></svg></div>
  );
}

function Typing({ label }) {
  return <div className="typing" aria-label={label}><i /><i /><i /></div>;
}

const norm = (s) => s.toLowerCase().replace(/[\p{P}\p{S}\s]/gu, '');

function getRecognition() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function mmss(ms) {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** "Speak with Dom": setup → spoken conversation with instant corrections → summary. */
export default function SpeakTutor() {
  const toast = useToast();

  // setup
  const [view, setView] = useState('setup'); // setup | talk | summary
  const [langId, setLangId] = useState('en');
  const [level, setLevel] = useState('Intermediate');
  const [topic, setTopic] = useState(SPEAK_TOPICS[0].label);
  const [explain, setExplain] = useState('en');
  const [showTr, setShowTr] = useState(true);
  const [voiceOn, setVoiceOn] = useState(true);
  const lang = speakLanguage(langId);

  // conversation
  const [items, setItems] = useState([]); // {role:'tutor', text, rom, tr} | {role:'learner', text, typed, correction}
  const [thinking, setThinking] = useState(false); // Dom is writing its next line
  const [hints, setHints] = useState([]);
  const [hintsOpen, setHintsOpen] = useState(false);
  const [error, setError] = useState(false);
  const [done, setDone] = useState(false);
  const [mic, setMic] = useState('idle'); // idle | listening | wait | blocked
  const [live, setLive] = useState('');
  const [mode, setMode] = useState('voice'); // voice | type
  const [noVoice, setNoVoice] = useState(false);
  const [typed, setTyped] = useState('');
  const [endOpen, setEndOpen] = useState(false);
  const [summary, setSummary] = useState(null);

  const itemsRef = useRef(items);
  itemsRef.current = items;
  const recRef = useRef(null);
  const transcriptRef = useRef('');
  const retryRef = useRef(null); // corrected sentence when "Say it again" is listening
  const ctrlRef = useRef(null);
  const timerRef = useRef(null);
  const startedAt = useRef(0);
  const voiceOnRef = useRef(voiceOn);
  voiceOnRef.current = voiceOn;

  const scrollDown = () => setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 30);

  const speak = useCallback((text, rate = 1, force = false) => {
    if ((!force && !voiceOnRef.current) || typeof window === 'undefined' || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang.voice;
      u.rate = rate;
      window.speechSynthesis.speak(u);
    } catch (e) { /* no voices */ }
  }, [lang.voice]);

  const stopAll = useCallback(() => {
    ctrlRef.current?.abort();
    clearTimeout(timerRef.current);
    try { recRef.current?.abort(); } catch (e) { /* not started */ }
    recRef.current = null;
    try { window.speechSynthesis?.cancel(); } catch (e) { /* none */ }
  }, []);
  useEffect(() => stopAll, [stopAll]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [view]);

  /* ── talking to the API ── */
  const request = useCallback(async (history) => {
    ctrlRef.current?.abort();
    const ac = new AbortController();
    ctrlRef.current = ac;
    setError(false);
    setThinking(true);
    setMic('wait');
    setHintsOpen(false);
    try {
      const res = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lang: langId, level, topic, explain, history }),
        signal: ac.signal,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(res.status === 429 ? 'rate' : 'reply');

      // 1) the correction appears on the learner's line…
      if (data.correction) {
        setItems((list) => list.map((it, i) => (i === list.length - 1 && it.role === 'learner' ? { ...it, correction: data.correction } : it)));
        scrollDown();
      }
      // 2) …then Dom answers.
      timerRef.current = setTimeout(() => {
        setThinking(false);
        setItems((list) => [...list, { role: 'tutor', text: data.reply.text, rom: data.reply.romanization, tr: data.reply.translation }]);
        setHints(data.hints || []);
        speak(data.reply.text);
        if (data.done) { setDone(true); setMic('idle'); } else { setMic('idle'); setLive(''); }
        scrollDown();
      }, data.correction ? 700 : 0);
    } catch (e) {
      if (e.name === 'AbortError') return;
      setThinking(false);
      setMic('idle');
      setError(e.message === 'rate' ? 'rate' : true);
      scrollDown();
    }
  }, [langId, level, topic, explain, speak]);

  const historyOf = (list) => list.map((it) => ({ role: it.role, text: it.text }));

  function submit(text, wasTyped) {
    const t = text.trim();
    if (!t || thinking || done) return;
    const next = [...itemsRef.current, { role: 'learner', text: t, typed: wasTyped, correction: undefined }];
    setItems(next);
    setLive('');
    scrollDown();
    request(historyOf(next));
  }

  function retryLast() {
    const list = itemsRef.current;
    if (!list.length) { request([]); return; }
    const last = list[list.length - 1];
    if (last.role === 'learner') request(historyOf(list));
  }

  /* ── conversation lifecycle ── */
  function start() {
    stopAll();
    setItems([]);
    setHints([]);
    setHintsOpen(false);
    setDone(false);
    setError(false);
    setLive('');
    setTyped('');
    const supported = Boolean(getRecognition());
    setNoVoice(!supported);
    setMode(supported ? 'voice' : 'type');
    setMic('idle');
    startedAt.current = Date.now();
    setView('talk');
    request([]);
  }

  function showSummary() {
    stopAll();
    const learner = itemsRef.current.filter((it) => it.role === 'learner');
    const fixes = learner.filter((it) => it.correction && !it.correction.ok);
    const s = {
      date: new Date().toISOString(),
      language: lang.name,
      voice: lang.voice,
      topic,
      level,
      said: learner.length,
      ok: learner.filter((it) => it.correction?.ok).length,
      fixed: fixes.length,
      time: mmss(Date.now() - startedAt.current),
      fixes: fixes.map((it) => ({ said: it.text, better: it.correction.corrected })),
    };
    try {
      const prev = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
      localStorage.setItem(HISTORY_KEY, JSON.stringify([s, ...prev].slice(0, 20)));
    } catch (e) { /* storage full or blocked */ }
    setSummary(s);
    setView('summary');
  }

  /* ── microphone ── */
  function listen(retryTarget) {
    const SR = getRecognition();
    if (!SR) { toast('Voice input isn\'t available in this browser'); return; }
    try { window.speechSynthesis?.cancel(); } catch (e) { /* none */ }
    const rec = new SR();
    rec.lang = lang.voice;
    rec.interimResults = true;
    rec.continuous = true;
    transcriptRef.current = '';
    retryRef.current = retryTarget || null;
    rec.onresult = (e) => {
      let t = '';
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      transcriptRef.current = t;
      setLive(t);
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        recRef.current = null;
        setMic('blocked');
      } else if (e.error === 'no-speech') {
        toast('Dom didn\'t hear anything. Try again a little louder.', MicOff);
      }
    };
    rec.onend = () => {
      if (recRef.current !== rec) return; // aborted or blocked
      recRef.current = null;
      setMic((m) => (m === 'listening' ? 'idle' : m));
      const said = transcriptRef.current.trim();
      const target = retryRef.current;
      retryRef.current = null;
      if (!said) { setLive(''); return; }
      if (target) {
        setLive('');
        if (norm(said) === norm(target)) toast('Perfect, that matches.');
        else toast(`Close. Try once more: ${target}`, Sparkles);
        return;
      }
      submit(said, false);
    };
    recRef.current = rec;
    setLive('');
    setHintsOpen(false);
    setMic('listening');
    try { rec.start(); } catch (e) { recRef.current = null; setMic('idle'); }
  }

  function onMic() {
    if (mic === 'listening') { try { recRef.current?.stop(); } catch (e) { /* already stopped */ } return; }
    listen();
  }

  function sayAgain(target) {
    if (noVoice) { toast('Voice input isn\'t available in this browser'); return; }
    if (mic !== 'idle') return;
    toast('Say it again. Dom will check just this sentence.');
    listen(target);
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast('Copied'); } catch (e) { toast('Couldn\'t copy'); }
  }

  /* ── render helpers ── */
  const learnerCount = items.filter((it) => it.role === 'learner').length;
  const listening = mic === 'listening';
  const dockHint = listening ? 'Listening… tap again when you\'re done'
    : mic === 'wait' ? 'Dom is talking…'
      : mic === 'blocked' ? 'Use the keyboard button to type instead'
        : 'Tap to speak · tap again when you\'re done';

  function DiffLine({ said, corrected }) {
    const runs = sentenceDiff(said, corrected, { chars: Boolean(lang.chars) });
    const sep = lang.chars ? '' : ' ';
    return (
      <div className="fix-line" lang={lang.voice}>
        {runs.map((r, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <Fragment key={i}>
            {i > 0 && sep}
            {r.type === 'del' ? <del>{r.text}</del> : r.type === 'ins' ? <ins>{r.text}</ins> : r.text}
          </Fragment>
        ))}
      </div>
    );
  }

  function Fix({ it }) {
    const c = it.correction;
    if (c.ok) {
      return (
        <div className="fix ok"><div className="fix-head"><CheckCircle2 className="icon" />Perfect. That sounds natural.</div>
          <div className="fix-acts"><button className="btn btn-ghost btn-sm" type="button" onClick={() => speak(it.text, 1, true)}><Volume2 className="icon" />Hear it</button></div></div>
      );
    }
    return (
      <div className="fix better"><div className="fix-head"><Sparkles className="icon" />Better way to say it</div>
        <DiffLine said={it.text} corrected={c.corrected} />
        {c.explanation && <p className={`fix-why${explain === 'km' ? ' km' : ''}`}>{c.explanation}</p>}
        <div className="fix-acts">
          <button className="btn btn-ghost btn-sm" type="button" onClick={() => speak(c.corrected, 1, true)}><Volume2 className="icon" />Hear it</button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={() => sayAgain(c.corrected)}><Mic className="icon" />Say it again</button>
          <button className="btn btn-ghost btn-sm" type="button" onClick={() => copy(c.corrected)}><Copy className="icon" />Copy</button>
        </div></div>
    );
  }

  /* ── views ── */
  if (view === 'setup') {
    return (
      <div className="container" style={{ maxWidth: 760 }}>
        <section>
          <div className="hero-speak glow">
            <span className="badge badge-accent"><span className="dot" />New · Speaking practice</span>
            <h1 className="display" style={{ marginTop: 16 }}>Speak it. <em>Dom fixes it.</em></h1>
            <p className="lead">Have a real conversation out loud, one turn at a time. After each thing you say, Dom shows a better way to say it and explains why.</p>
          </div>

          <div className="stack gap6">
            <div>
              <p className="label" style={{ marginBottom: 10 }}>I want to practise</p>
              <div className="lang-grid">
                {SPEAK_LANGUAGES.map((l) => (
                  <button key={l.id} type="button" className="lang" aria-pressed={langId === l.id} onClick={() => setLangId(l.id)}>
                    <span className={`lang-glyph ${l.tint}`}>{l.glyph}</span><span><b>{l.name}</b><small>{l.small}</small></span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label" style={{ marginBottom: 10 }}>My level</p>
              <div className="seg">
                {SPEAK_LEVELS.map((l) => <button key={l} type="button" aria-pressed={level === l} onClick={() => setLevel(l)}>{l}</button>)}
              </div>
            </div>

            <div>
              <p className="label" style={{ marginBottom: 10 }}>Talk about</p>
              <div className="chips">
                {SPEAK_TOPICS.map((t) => {
                  const Icon = TOPIC_ICONS[t.icon];
                  return <button key={t.label} type="button" className="chip" aria-pressed={topic === t.label} onClick={() => setTopic(t.label)}><Icon className="icon" />{t.label}</button>;
                })}
              </div>
            </div>

            <div className="grid g2" style={{ gap: 20 }}>
              <div className="field"><label className="label" htmlFor="explainIn">Explain my mistakes in</label>
                <select className="select" id="explainIn" value={explain} onChange={(e) => setExplain(e.target.value)}>
                  {EXPLAIN_LANGUAGES.map((e) => <option key={e.id} value={e.id}>{e.label}</option>)}
                </select>
              </div>
              <div className="stack gap3" style={{ justifyContent: 'flex-end' }}>
                <label className="switch"><input type="checkbox" checked={showTr} onChange={(e) => setShowTr(e.target.checked)} /><span className="track" />Show translations</label>
                <label className="switch"><input type="checkbox" checked={voiceOn} onChange={(e) => setVoiceOn(e.target.checked)} /><span className="track" />Dom speaks out loud</label>
              </div>
            </div>

            <div>
              <button className="btn btn-primary btn-lg" type="button" style={{ width: '100%' }} onClick={start}><Mic className="icon" />Start talking</button>
              <p className="help" style={{ textAlign: 'center', marginTop: 10 }}>Your browser will ask to use your microphone. Your voice is turned into text in your browser; only the text is sent to Dom.</p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  if (view === 'summary' && summary) {
    return (
      <div className="container" style={{ maxWidth: 760 }}>
        <section style={{ padding: '48px 0' }}>
          <p className="eyebrow">Session summary</p>
          <h1 style={{ margin: '8px 0 24px' }}>{summary.topic} · {summary.language}</h1>
          <div className="grid g4">
            <div className="stat"><b>{summary.said}</b><span>things you said</span></div>
            <div className="stat"><b>{summary.ok}</b><span>perfect first time</span></div>
            <div className="stat"><b>{summary.fixed}</b><span>corrected</span></div>
            <div className="stat"><b>{summary.time}</b><span>minutes talking</span></div>
          </div>
          {summary.fixes.length > 0 && (
            <>
              <div className="section-head" style={{ marginTop: 40 }}><h2>Practise these again</h2></div>
              <div className="list">
                {summary.fixes.map((f, i) => (
                  // eslint-disable-next-line react/no-array-index-key
                  <div className="row" key={i}>
                    <div className="row-ico" style={{ background: 'var(--accent-tint)', color: 'var(--accent-ink)' }}><Sparkles className="icon" /></div>
                    <div className="row-main"><div className="row-title" style={{ whiteSpace: 'normal' }} lang={summary.voice}>{f.better}</div><div className="row-sub" style={{ textDecoration: 'line-through' }}>{f.said}</div></div>
                    <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Hear it" onClick={() => speak(f.better, 1, true)}><Volume2 className="icon" /></button>
                  </div>
                ))}
              </div>
            </>
          )}
          <div className="note note-info" style={{ marginTop: 16 }}><Info className="icon" /><div><b>Saved on this device</b>Your summaries stay in this browser. Clearing browser data removes them.</div></div>
          <div className="hstack gap2" style={{ marginTop: 24 }}>
            <button className="btn btn-primary" type="button" onClick={start}><RotateCcw className="icon" />Practise this again</button>
            <button className="btn btn-secondary" type="button" onClick={() => setView('setup')}>Choose another topic</button>
          </div>
        </section>
      </div>
    );
  }

  // view === 'talk'
  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <section>
        <div className="sess">
          <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Back to setup" onClick={() => { stopAll(); setView('setup'); }}><ArrowLeft className="icon" /></button>
          <span className="badge badge-outline">{lang.name}</span><span className="badge">{level}</span><span className="badge">{topic}</span>
          <span className="spacer" />
          <span className="faint mono" style={{ fontSize: 12 }}>Turn {Math.min(learnerCount + 1, SPEAK_TURNS)} of {SPEAK_TURNS}</span>
          <button className="btn btn-secondary btn-sm" type="button" onClick={() => setEndOpen(true)}>End</button>
        </div>

        <div className="talk">
          {items.map((it, i) => (it.role === 'tutor' ? (
            // eslint-disable-next-line react/no-array-index-key
            <div className="msg-ai" key={i}><AiMark /><div className="ai-body">
              <div className="ai-line" lang={lang.voice}>{it.text}</div>
              {it.rom && <div className="ai-rom">{it.rom}</div>}
              {it.tr && showTr && <div className={`ai-tr${explain === 'km' ? ' km' : ''}`}>{it.tr}</div>}
              <div className="msg-actions">
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => speak(it.text, 1, true)}><Volume2 className="icon" />Replay</button>
                <button className="btn btn-ghost btn-sm" type="button" onClick={() => speak(it.text, 0.7, true)}><Snail className="icon" />Slower</button>
              </div>
            </div></div>
          ) : (
            // eslint-disable-next-line react/no-array-index-key
            <div className="user-turn" key={i}>
              <div className="heard">{it.typed ? <><Keyboard className="icon" style={{ width: 13, height: 13 }} />You typed</> : <><Mic className="icon" style={{ width: 13, height: 13 }} />Dom heard</>}</div>
              <div className="msg-user" lang={lang.voice}>{it.text}</div>
              {it.correction ? <Fix it={it} /> : (i === items.length - 1 && !error && <div className="checking"><span className="typing"><i /><i /><i /></span>Checking your sentence…</div>)}
            </div>
          )))}
          {thinking && (items.length === 0 || items[items.length - 1].correction) && <div className="msg-ai"><AiMark /><Typing label="Dom is thinking" /></div>}
          {error && (
            <div className="note note-danger"><WifiOff className="icon" /><div><b>Dom couldn&apos;t reply</b>{error === 'rate' ? 'You\'ve talked a lot this hour. Take a short break, then try again.' : 'Check your connection and try again. Your conversation is still here.'}<div style={{ marginTop: 10 }}><button className="btn btn-secondary btn-sm" type="button" onClick={retryLast}>Try again</button></div></div></div>
          )}
        </div>

        {done && !thinking && (
          <div className="note note-success"><PartyPopper className="icon" /><div><b>Nice work, conversation finished</b>See what you got right and the phrases worth practising again.<div style={{ marginTop: 10 }}><button className="btn btn-primary btn-sm" type="button" onClick={showSummary}>See my summary</button></div></div></div>
        )}

        {!done && (
          <div className="dock">
            {hintsOpen && hints.length > 0 && (
              <div className="hints">
                <p className="eyebrow">You could say</p>
                {hints.map((h) => <button key={h} type="button" className="chip" onClick={() => speak(h, 1, true)}><Volume2 className="icon" />{h}</button>)}
              </div>
            )}
            {mode === 'voice' ? (
              <>
                <div className="live">
                  {mic === 'blocked' ? (
                    <div className="note note-warning" style={{ textAlign: 'left' }}><MicOff className="icon" /><div><b>Microphone blocked</b>Click the lock icon in the address bar, allow the microphone, then reload. Or type your answers for now.</div></div>
                  ) : listening ? (
                    <><span className="wave"><i /><i /><i /><i /><i /></span>{live}</>
                  ) : mic === 'wait' ? null : <span className="faint">Tap the mic and answer Dom</span>}
                </div>
                <div className="dock-row">
                  <button className="btn btn-secondary btn-icon dock-side" type="button" aria-label="Type instead" onClick={() => { try { recRef.current?.abort(); } catch (e) { /* */ } recRef.current = null; if (mic === 'listening') setMic('idle'); setMode('type'); }}><Keyboard className="icon" /></button>
                  <button className={`mic-btn${listening ? ' on' : ''}`} type="button" aria-label={listening ? 'Stop speaking' : 'Start speaking'} disabled={mic === 'wait' || mic === 'blocked'} onClick={onMic}>
                    {listening ? <Square className="icon" /> : mic === 'blocked' ? <MicOff className="icon" /> : <Mic className="icon" />}
                  </button>
                  <button className="btn btn-secondary btn-icon dock-side" type="button" aria-label="Help me answer" title="Help me answer" onClick={() => setHintsOpen((o) => !o)}><Lightbulb className="icon" /></button>
                </div>
                <p className="dock-hint">{dockHint}</p>
              </>
            ) : (
              <>
                <form className="prompt-box compact" onSubmit={(e) => { e.preventDefault(); if (typed.trim() && !thinking) { submit(typed, true); setTyped(''); } }}>
                  <textarea
                    rows={1}
                    placeholder="Type your answer…"
                    value={typed}
                    autoFocus
                    lang={lang.voice}
                    onChange={(e) => setTyped(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }}
                  />
                  <button className="btn btn-ghost btn-icon" type="button" aria-label="Speak instead" onClick={() => { if (noVoice) { toast('Voice input isn\'t available in this browser'); return; } setMode('voice'); }}><Mic className="icon" /></button>
                  <button className="btn btn-primary btn-icon" type="submit" aria-label="Send" disabled={thinking}><ArrowUp className="icon" /></button>
                </form>
                <p className="dock-hint">{noVoice ? 'Voice input needs Chrome, Edge or Safari. You can still type, and Dom still speaks.' : 'Typing works too. Dom still corrects every answer.'}</p>
              </>
            )}
          </div>
        )}
      </section>

      <Modal open={endOpen} title="End this conversation?" onClose={() => setEndOpen(false)} cancelLabel="Keep talking" okLabel="End and see summary" onOk={() => { setEndOpen(false); showSummary(); }}>
        <p className="muted">You&apos;ll see a summary of what you said so far and the corrections to practise.</p>
      </Modal>
    </div>
  );
}

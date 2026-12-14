'use client';

import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, Sparkles, Check, RefreshCw, Download, Info, ArrowLeft, TriangleAlert, Hourglass, Presentation } from 'lucide-react';
import { useToast } from '../site/Toast';
import { SLIDE_LANGUAGES, SLIDE_STYLES, SLIDE_EXAMPLES } from '../../data/slides';
import { track } from '../../utils/analytics';

const MIN = 3;
const MAX = 30;

// Step timings while the single request runs (the server doesn't stream progress).
const STEP_AT = [0, 1500, 9000];

function formatSize(bytes) {
  return bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function base64ToBlob(b64) {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' });
}

function Thumbs({ deck, styleCls }) {
  return (
    <div className="thumbs">
      <div className="thumb"><div className={`slide cover ${styleCls}`}><h5>{deck.title}</h5>{deck.subtitle && <p>{deck.subtitle}</p>}</div><span className="thumb-n">1</span></div>
      {deck.slides.map((s, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <div className="thumb" key={i}><div className={`slide ${styleCls}`}><h5>{s.title}</h5><ul>{(s.bullets || []).map((b, k) => <li key={k}>{b}</li>)}</ul></div><span className="thumb-n">{i + 2}</span></div>
      ))}
    </div>
  );
}

/** The /slides tool: form → generating → result (preview + download), plus error / rate-limit states. */
export default function SlidesTool({ children }) {
  const toast = useToast();
  const [view, setView] = useState('form'); // form | gen | result | error | limit
  const [topic, setTopic] = useState('');
  const [invalid, setInvalid] = useState(false);
  const [count, setCount] = useState(8);
  const [language, setLanguage] = useState('English');
  const [style, setStyle] = useState('violet');
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(null); // { deck, blob, filename, size, styleCls }
  const [wait, setWait] = useState(0); // minutes until more decks are allowed
  const [maxDecks, setMaxDecks] = useState(5);
  const ctrl = useRef(null);
  const timers = useRef([]);
  const topicRef = useRef(null);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => () => { clearTimers(); ctrl.current?.abort(); }, []);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [view]);

  const showInvalid = () => { setInvalid(true); topicRef.current?.focus(); };

  async function make() {
    const t = topic.trim();
    if (t.length < 3) { setView('form'); showInvalid(); return; }
    ctrl.current?.abort();
    const ac = new AbortController();
    ctrl.current = ac;
    clearTimers();
    setStep(0);
    setView('gen');
    STEP_AT.slice(1).forEach((ms, i) => timers.current.push(setTimeout(() => setStep(i + 1), ms)));
    try {
      const res = await fetch('/api/slides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic: t, count, language, style }),
        signal: ac.signal,
      });
      const data = await res.json().catch(() => ({}));
      clearTimers();
      track('slides_generate', { count, language, style, result: res.status === 429 ? 'rate_limited' : res.ok && data.deck ? 'ok' : 'error' });
      if (res.status === 429) { setWait(Math.max(1, Math.ceil((data.retryAfter || 60) / 60))); setMaxDecks(data.max || 5); setView('limit'); return; }
      if (!res.ok || !data.deck) { setView('error'); return; }
      const styleCls = SLIDE_STYLES.find((s) => s.value === style)?.cls || '';
      setResult({ deck: data.deck, blob: base64ToBlob(data.file), filename: data.filename, size: data.size, styleCls });
      setView('result');
    } catch (e) {
      clearTimers();
      if (e.name !== 'AbortError') setView('error');
    }
  }

  function cancel() {
    ctrl.current?.abort();
    clearTimers();
    setView('form');
    toast('Stopped');
  }

  function download() {
    if (!result) return;
    track('slides_download', { count: result.deck?.slides?.length, style });
    const url = URL.createObjectURL(result.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    toast(`Downloading ${result.filename}`);
  }

  const stepClass = (i) => (i < step ? 'done' : i === step ? 'now' : '');

  return (
    <>
      <div className="container" style={{ maxWidth: 880 }}>
        {view === 'form' && (
          <section>
            <div className="hero-slides glow">
              <span className="badge badge-accent"><span className="dot" />Free · No sign-up</span>
              <h1 className="display" style={{ marginTop: 16 }}>Turn any topic into <em>slides.</em></h1>
              <p className="lead">Type a topic, choose how many slides you need, and download a PowerPoint file you can edit. It takes about 20 seconds.</p>
            </div>

            <form className={`tool-card${invalid ? ' has-error' : ''}`} noValidate onSubmit={(e) => { e.preventDefault(); make(); }}>
              <label className="label" htmlFor="topic" style={{ display: 'block', marginBottom: 8 }}>What is your presentation about?</label>
              <textarea
                id="topic"
                ref={topicRef}
                rows={3}
                maxLength={500}
                placeholder="e.g. The water cycle, for a grade 7 science class"
                value={topic}
                onChange={(e) => { setTopic(e.target.value); if (e.target.value.trim().length >= 3) setInvalid(false); }}
              />
              <p className="help" style={{ color: 'var(--danger)' }} hidden={!invalid}>Describe your topic in a few words, like &quot;The water cycle&quot;.</p>
              <div className="tool-opts">
                <div className="field"><span className="label">Slides</span>
                  <div className="stepper" role="group" aria-label="Number of slides">
                    <button type="button" aria-label="Fewer slides" disabled={count <= MIN} onClick={() => setCount((c) => Math.max(MIN, c - 1))}><Minus className="icon" /></button>
                    <output>{count}</output>
                    <button type="button" aria-label="More slides" disabled={count >= MAX} onClick={() => setCount((c) => Math.min(MAX, c + 1))}><Plus className="icon" /></button>
                  </div>
                </div>
                <div className="field"><label className="label" htmlFor="lang">Language</label>
                  <select className="select" id="lang" style={{ width: 150 }} value={language} onChange={(e) => setLanguage(e.target.value)}>
                    {SLIDE_LANGUAGES.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </div>
                <div className="field"><span className="label">Style</span>
                  <div className="style-pick">
                    {SLIDE_STYLES.map((s) => (
                      <button key={s.value} type="button" aria-pressed={style === s.value} aria-label={s.label} title={s.label} onClick={() => setStyle(s.value)}><span style={{ background: s.swatch }} /></button>
                    ))}
                  </div>
                </div>
                <div className="go"><button className="btn btn-primary btn-lg" type="submit"><Sparkles className="icon" />Make slides</button></div>
              </div>
            </form>

            <div style={{ marginTop: 20 }}>
              <p className="eyebrow" style={{ textAlign: 'center', marginBottom: 12 }}>Try one</p>
              <div className="chips" style={{ justifyContent: 'center' }}>
                {SLIDE_EXAMPLES.map((ex) => (
                  <button key={ex} className="chip" type="button" onClick={() => { setTopic(ex); setInvalid(false); topicRef.current?.focus(); }}>{ex}</button>
                ))}
              </div>
            </div>
          </section>
        )}

        {view === 'gen' && (
          <section style={{ paddingTop: 48 }}>
            <div className="card">
              <div className="hstack between gap4" style={{ marginBottom: 20 }}>
                <div><p className="eyebrow">Making your slides</p><h3 style={{ marginTop: 6 }}>{topic.trim()}</h3></div>
                <button className="btn btn-ghost btn-sm" type="button" onClick={cancel}>Cancel</button>
              </div>
              <ol className="steps">
                {['Planning the outline', `Writing ${count} slides`, 'Building the PowerPoint file'].map((label, i) => (
                  <li key={label} className={stepClass(i)}><span className="st"><Check className="icon" /></span>{label}</li>
                ))}
              </ol>
              <div className="thumbs" style={{ marginTop: 28 }}>
                <div className="skel" style={{ aspectRatio: '16/9' }} /><div className="skel" style={{ aspectRatio: '16/9' }} /><div className="skel" style={{ aspectRatio: '16/9' }} />
              </div>
            </div>
          </section>
        )}

        {view === 'result' && result && (
          <section style={{ paddingTop: 48 }}>
            <div className="result-head">
              <div className="file-chip"><div className="row-ico"><Presentation className="icon" /></div><div><h3 style={{ fontSize: 'var(--fs-lg)' }}>{result.deck.title}</h3><p className="row-sub">{result.deck.slides.length + 1} slides · cover + {result.deck.slides.length} · PowerPoint (.pptx) · {formatSize(result.size)}</p></div></div>
              <div className="hstack gap2">
                <button className="btn btn-secondary" type="button" onClick={make}><RefreshCw className="icon" />Make another version</button>
                <button className="btn btn-primary" type="button" onClick={download}><Download className="icon" />Download .pptx</button>
              </div>
            </div>
            <Thumbs deck={result.deck} styleCls={result.styleCls} />
            <div className="note note-info" style={{ marginTop: 20 }}><Info className="icon" /><div><b>Opens in PowerPoint, Google Slides and Keynote</b>Every title and bullet is normal text, so you can change anything after you download. Check facts before you present.</div></div>
            <div className="hstack gap2" style={{ marginTop: 20 }}><button className="btn btn-ghost" type="button" onClick={() => setView('form')}><ArrowLeft className="icon" />New topic</button></div>
          </section>
        )}

        {view === 'error' && (
          <section style={{ paddingTop: 48 }}>
            <div className="card empty"><div className="empty-ico" style={{ background: 'var(--danger-tint)', color: 'var(--danger)' }}><TriangleAlert className="icon icon-lg" /></div><h4>Dom couldn&apos;t make these slides</h4><p>The AI service is busy right now. Your topic is saved, so you can try again.</p><div className="hstack gap2" style={{ justifyContent: 'center' }}><button className="btn btn-secondary" type="button" onClick={() => setView('form')}>Edit topic</button><button className="btn btn-primary" type="button" onClick={make}><RefreshCw className="icon" />Try again</button></div></div>
          </section>
        )}

        {view === 'limit' && (
          <section style={{ paddingTop: 48 }}>
            <div className="card empty"><div className="empty-ico" style={{ background: 'var(--warning-tint)', color: 'var(--warning)' }}><Hourglass className="icon icon-lg" /></div><h4>Take a short break</h4><p>You&apos;ve made {maxDecks} decks in the last hour. You can make more in {wait} {wait === 1 ? 'minute' : 'minutes'}.</p><button className="btn btn-secondary" type="button" onClick={() => setView('form')}>Back</button></div>
          </section>
        )}
      </div>

      {/* Page content (server-rendered) shows under the form only. */}
      <div hidden={view !== 'form'}>{children}</div>
    </>
  );
}

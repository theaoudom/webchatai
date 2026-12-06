'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Mic, MicOff, Square, Eye, SkipForward, Volume2, Sparkles, CheckCircle2, Trophy, PartyPopper,
  Check, RotateCcw, ArrowUp,
} from 'lucide-react';
import { useToast } from '../site/Toast';
import { speakLanguage } from '../../data/speak';
import { loadPhrases, duePhrases, recordReview, agoLabel, markPractised } from '../../utils/phrases';
import { checkSpoken } from '../../utils/speechMatch';
import { getRecognition, startListening, say } from './speech';

function Diff({ runs, voice, chars }) {
  const sep = chars ? '' : ' ';
  return (
    <div className="fix-line" lang={voice}>
      {runs.map((r, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <Fragment key={i}>{i > 0 && sep}{r.type === 'del' ? <del>{r.text}</del> : r.type === 'ins' ? <ins>{r.text}</ins> : r.text}</Fragment>
      ))}
    </div>
  );
}

/** Daily speaking review: say the better version of each phrase that is due today. */
export default function DailyReview({ onExit, onBook }) {
  const toast = useToast();
  const [list, setList] = useState(null);
  const [i, setI] = useState(0);
  const [peek, setPeek] = useState(false);
  const [tries, setTries] = useState(0);
  const [result, setResult] = useState(null); // { ok:true, outcome } | { ok:false, runs }
  const [results, setResults] = useState([]); // { p, firstTime, outcome }
  const [mic, setMic] = useState('idle'); // idle | listening | blocked
  const [live, setLive] = useState('');
  const [typed, setTyped] = useState('');
  const [noVoice, setNoVoice] = useState(false);
  const [streak, setStreak] = useState(0);
  const recRef = useRef(null);

  useEffect(() => {
    setList(duePhrases(loadPhrases()));
    setNoVoice(!getRecognition());
    return () => { try { recRef.current?.abort(); } catch (e) { /* */ } };
  }, []);
  if (!list) return <div className="container" style={{ maxWidth: 760, minHeight: '60vh' }} />;

  const finished = i >= list.length;
  const p = list[i];
  const L = p ? speakLanguage(p.lang) : null;
  const chars = Boolean(L?.chars);

  function finishCard(firstTime) {
    const outcome = recordReview(p.id, firstTime);
    setResults((r) => [...r, { p, firstTime, outcome }]);
    return outcome;
  }

  function check(candidates) {
    if (!candidates.length) { setLive(''); toast('Dom didn\'t hear anything. Try again a little louder.', MicOff); return; }
    const c = checkSpoken(candidates, p.good, p.lang, { chars });
    setLive('');
    if (c.ok) {
      const outcome = finishCard(!peek && tries === 0);
      setResult({ ok: true, outcome });
      say(p.good, p.voice);
    } else {
      setTries((t) => t + 1);
      setResult({ ok: false, runs: c.runs });
    }
  }

  function listen() {
    const rec = startListening({
      lang: p.voice,
      onLive: setLive,
      onError: (err) => {
        if (err === 'not-allowed' || err === 'service-not-allowed') { recRef.current = null; setMic('blocked'); }
      },
      onEnd: (candidates, r) => {
        if (recRef.current !== r) return;
        recRef.current = null;
        setMic('idle');
        check(candidates);
      },
    });
    if (!rec) { setNoVoice(true); return; }
    recRef.current = rec;
    setMic('listening');
  }
  function onMic() {
    if (mic === 'listening') { try { recRef.current?.stop(); } catch (e) { /* */ } return; }
    listen();
  }

  function next() {
    try { recRef.current?.abort(); } catch (e) { /* not listening */ }
    recRef.current = null;
    setMic((m) => (m === 'blocked' ? m : 'idle'));
    setI((n) => n + 1);
    setPeek(false); setTries(0); setResult(null); setLive(''); setTyped('');
    if (i + 1 >= list.length) setStreak(markPractised());
  }
  function moveOn() {
    if (!result?.ok) finishCard(false);
    next();
  }

  /* ── finished ── */
  if (finished) {
    const right = results.filter((r) => r.firstTime).length;
    const back = results.filter((r) => r.outcome === 'tomorrow').length;
    return (
      <div className="container" style={{ maxWidth: 760 }}>
        <section style={{ paddingBottom: 64 }}>
          <div className="sess">
            <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Back to setup" onClick={onExit}><ArrowLeft className="icon" /></button>
            <span className="badge badge-outline">Daily review</span><span className="spacer" />
            <span className="faint mono" style={{ fontSize: 12 }}>Done</span>
          </div>
          <div className="rv-bar"><i style={{ width: '100%' }} /></div>
          {list.length === 0 ? (
            <div className="empty" style={{ padding: '24px 0 32px' }}>
              <div className="empty-ico"><Check className="icon" /></div>
              <h2 style={{ marginBottom: 8 }}>Nothing to review today</h2>
              <p>Come back tomorrow, or have a new conversation.</p>
              <button className="btn btn-primary" type="button" onClick={onExit}><Mic className="icon" />Start a conversation</button>
            </div>
          ) : (
            <>
              <div className="empty" style={{ padding: '24px 0 32px' }}>
                <div className="empty-ico" style={{ background: 'var(--accent-tint)', color: 'var(--accent-ink)' }}><PartyPopper className="icon" /></div>
                <h2 style={{ marginBottom: 8 }}>Review done</h2>
                <p>{right} of {results.length} right first time. {back ? `Dom will bring back ${back} tomorrow.` : 'See you tomorrow.'}</p>
              </div>
              <div className="grid g3">
                <div className="stat"><b>{right}</b><span>right first time</span></div>
                <div className="stat"><b>{back}</b><span>back tomorrow</span></div>
                <div className="stat"><b>{streak}</b><span>{streak === 1 ? 'day in a row' : 'days in a row'}</span></div>
              </div>
              <div className="list" style={{ marginTop: 24 }}>
                {results.map((r) => (
                  <div className="row" key={r.p.id}>
                    <div className="row-ico" style={r.firstTime ? { background: 'var(--success-tint)', color: 'var(--success)' } : { background: 'var(--warning-tint)', color: 'var(--warning)' }}>
                      {r.firstTime ? <Check className="icon" /> : <RotateCcw className="icon" />}
                    </div>
                    <div className="row-main"><div className="row-title" style={{ whiteSpace: 'normal' }} lang={r.p.voice}>{r.p.good}</div><div className="row-sub">{r.outcome === 'learned' ? 'Learned' : `Next review ${r.outcome}`}</div></div>
                  </div>
                ))}
              </div>
              <div className="hstack gap2" style={{ marginTop: 24, flexWrap: 'wrap' }}>
                <button className="btn btn-primary" type="button" onClick={onExit}><Mic className="icon" />Start a conversation</button>
                <button className="btn btn-secondary" type="button" onClick={onBook}>My phrases</button>
              </div>
            </>
          )}
        </section>
      </div>
    );
  }

  /* ── one card ── */
  const okMsg = !result?.ok ? ''
    : result.outcome === 'learned' ? 'Learned! That\'s 3 times right. It moves to Learned.'
      : (peek || tries) ? `Good. ${peek ? 'You looked at the answer' : 'It took two tries'}, so it comes back tomorrow.`
        : `Got it! Next review ${result.outcome}.`;
  // Words (or characters) still said the old way.
  const changed = result && !result.ok
    ? result.runs.filter((r) => r.type === 'del').reduce((n, r) => n + (chars ? 1 : r.text.split(/\s+/).length), 0) : 0;
  const typeMode = noVoice || mic === 'blocked';

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <section style={{ paddingBottom: 64 }}>
        <div className="sess">
          <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Back to setup" onClick={onExit}><ArrowLeft className="icon" /></button>
          <span className="badge badge-outline">Daily review</span><span className="spacer" />
          <span className="faint mono" style={{ fontSize: 12 }}>{i + 1} of {list.length}</span>
          <button className="btn btn-secondary btn-sm" type="button" onClick={onExit}>Stop</button>
        </div>
        <div className="rv-bar"><i style={{ width: `${(i / list.length) * 100}%` }} /></div>

        <div className="rv-card">
          <div className="rv-ctx"><span className="badge">{L?.name || p.lang}</span>{p.topic} · {agoLabel(p)}</div>
          {p.asked && <p className="rv-asked">Dom asked: <span lang={p.voice}>“{p.asked}”</span></p>}
          <p className="rv-task">Last time you said</p>
          <p className="rv-old" lang={p.voice}>{p.bad}</p>
          <p className="rv-task" style={{ marginTop: 24 }}>Now say the better version</p>
          {peek && (
            <div className="rv-answer"><p className="rv-task">Answer</p><div className="tl" lang={p.voice}>{p.good}</div></div>
          )}
          {result && (
            <div className="rv-result">
              {result.ok ? (
                <>
                  <div className="fix ok">
                    <div className="fix-head">{result.outcome === 'learned' ? <Trophy className="icon" /> : <CheckCircle2 className="icon" />}{okMsg}</div>
                    <div className="fix-line" lang={p.voice}>{p.good}</div>
                    <div className="fix-acts"><button className="btn btn-ghost btn-sm" type="button" onClick={() => say(p.good, p.voice)}><Volume2 className="icon" />Hear it</button></div>
                  </div>
                  <div className="rv-next"><button className="btn btn-primary" type="button" onClick={next}>{i + 1 < list.length ? 'Next phrase' : 'See results'}<ArrowRight className="icon" /></button></div>
                </>
              ) : (
                <>
                  <div className="fix better">
                    <div className="fix-head"><Sparkles className="icon" />{changed === 1 ? 'Almost. One word is still the old way.' : 'Almost. Compare with the better version.'}</div>
                    <Diff runs={result.runs} voice={p.voice} chars={chars} />
                    {p.why && <p className={`fix-why${p.explain === 'km' ? ' km' : ''}`}>{p.why}</p>}
                    <div className="fix-acts"><button className="btn btn-ghost btn-sm" type="button" onClick={() => say(p.good, p.voice)}><Volume2 className="icon" />Hear it</button></div>
                  </div>
                  <div className="rv-next">
                    <button className="btn btn-primary" type="button" onClick={() => { setResult(null); setLive(''); }}><Mic className="icon" />Try again</button>
                    <button className="btn btn-secondary" type="button" onClick={moveOn}>Move on</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {!result && (
          <div>
            {typeMode ? (
              <>
                {mic === 'blocked' && (
                  <div className="note note-warning" style={{ marginTop: 20 }}><MicOff className="icon" /><div><b>Microphone blocked</b>Click the lock icon in the address bar, allow the microphone, then reload. Or type it for now.</div></div>
                )}
                <form className="prompt-box compact" style={{ marginTop: 20 }} onSubmit={(e) => { e.preventDefault(); if (typed.trim()) { check([typed.trim()]); setTyped(''); } }}>
                  <textarea rows={1} placeholder="Type the better version…" value={typed} lang={p.voice} onChange={(e) => setTyped(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); e.currentTarget.form.requestSubmit(); } }} />
                  <button className="btn btn-primary btn-icon" type="submit" aria-label="Check"><ArrowUp className="icon" /></button>
                </form>
                <div className="rv-next">
                  <button className="btn btn-ghost btn-sm" type="button" onClick={() => { setPeek(true); say(p.good, p.voice); }}><Eye className="icon" />Show the answer</button>
                  <button className="btn btn-ghost btn-sm" type="button" onClick={moveOn}><SkipForward className="icon" />Skip</button>
                </div>
                {noVoice && <p className="dock-hint">Voice input needs Chrome, Edge or Safari. You can still type it.</p>}
              </>
            ) : (
              <>
                <div className="live" style={{ marginTop: 20 }}>
                  {mic === 'listening' ? <><span className="wave"><i /><i /><i /><i /><i /></span>{live}</> : <span className="faint">{tries ? 'Try once more' : 'Tap the mic and say it out loud'}</span>}
                </div>
                <div className="dock-row">
                  <button className="btn btn-secondary btn-icon dock-side" type="button" aria-label="Show the answer" title="Show the answer" disabled={peek}
                    onClick={() => { setPeek(true); say(p.good, p.voice); toast('Now say it yourself. It will come back tomorrow.'); }}><Eye className="icon" /></button>
                  <button className={`mic-btn${mic === 'listening' ? ' on' : ''}`} type="button" aria-label={mic === 'listening' ? 'Stop speaking' : 'Start speaking'} onClick={onMic}>
                    {mic === 'listening' ? <Square className="icon" /> : <Mic className="icon" />}
                  </button>
                  <button className="btn btn-secondary btn-icon dock-side" type="button" aria-label="Skip" title="Skip" onClick={moveOn}><SkipForward className="icon" /></button>
                </div>
                <p className="dock-hint">Tap to speak · tap again when you&apos;re done</p>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

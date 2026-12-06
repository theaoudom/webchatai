'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, Play, Volume2, Trash2, NotebookPen, Check, Mic, Info } from 'lucide-react';
import { useToast } from '../site/Toast';
import { speakLanguage } from '../../data/speak';
import { loadPhrases, phraseState, nextLabel, agoLabel, removePhrase, restorePhrase, LEARNED_AFTER } from '../../utils/phrases';
import { say } from './speech';

const LABELS = { due: 'To review', all: 'All', learned: 'Learned' };

function Dots({ n }) {
  return (
    <span className="dots" title={`Said right ${Math.min(n, LEARNED_AFTER)} of ${LEARNED_AFTER} times`}>
      {Array.from({ length: LEARNED_AFTER }, (_, k) => <i key={k} className={k < n ? 'on' : undefined} />)}
    </span>
  );
}

/** "My phrases": every saved correction, with filters, Hear it and Remove (with Undo). */
export default function PhraseBook({ onBack, onReview, onTalk }) {
  const toast = useToast();
  const [list, setList] = useState(null);
  const [filter, setFilter] = useState('due');

  useEffect(() => {
    const l = loadPhrases();
    setList(l);
    if (!l.some((p) => phraseState(p) === 'due')) setFilter('all');
  }, []);
  if (!list) return <div className="container" style={{ maxWidth: 760, minHeight: '60vh' }} />;

  const counts = {
    due: list.filter((p) => phraseState(p) === 'due').length,
    all: list.length,
    learned: list.filter((p) => phraseState(p) === 'learned').length,
  };
  const shown = list.filter((p) => filter === 'all' || phraseState(p) === filter);

  function remove(p) {
    const index = list.findIndex((x) => x.id === p.id);
    setList(removePhrase(p.id));
    toast('Phrase removed', Trash2, { label: 'Undo', onClick: () => setList(restorePhrase(p, index)) });
  }

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <section style={{ padding: '32px 0 64px' }}>
        <button className="btn btn-ghost btn-sm" type="button" style={{ marginLeft: -8 }} onClick={onBack}><ArrowLeft className="icon" />Speak with Dom</button>
        <div className="hstack" style={{ justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', margin: '16px 0 24px' }}>
          <div style={{ maxWidth: '52ch' }}>
            <h1>My phrases</h1>
            <p className="muted" style={{ marginTop: 8 }}>Every correction from your conversations is saved here. Dom brings each one back to practise out loud until you get it right three times.</p>
          </div>
          {counts.due > 0 && <button className="btn btn-primary" type="button" onClick={onReview}><Play className="icon" />Review {counts.due} now</button>}
        </div>

        {list.length > 0 && (
          <div className="seg">
            {Object.keys(LABELS).map((f) => <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{LABELS[f]} ({counts[f]})</button>)}
          </div>
        )}

        <div className="stack gap3" style={{ marginTop: 16 }}>
          {list.length === 0 ? (
            <div className="empty">
              <div className="empty-ico"><NotebookPen className="icon" /></div>
              <h4>No phrases yet</h4>
              <p>When Dom corrects something you say, it&apos;s saved here so you can practise it again later.</p>
              <button className="btn btn-primary" type="button" onClick={onTalk}><Mic className="icon" />Start a conversation</button>
            </div>
          ) : shown.length === 0 ? (
            <div className="empty" style={{ padding: '32px 16px' }}>
              <div className="empty-ico"><Check className="icon" /></div>
              <h4>{filter === 'due' ? 'Nothing to review today' : 'No learned phrases yet'}</h4>
              <p>{filter === 'due' ? 'Come back tomorrow, or have a new conversation.' : 'Say a phrase right in 3 reviews and it moves here.'}</p>
            </div>
          ) : shown.map((p) => {
            const L = speakLanguage(p.lang);
            const st = phraseState(p);
            return (
              <div className="phrase" key={p.id}>
                <div>
                  <div className="p-good" lang={p.voice}>{p.good}</div>
                  <div className="p-bad" lang={p.voice}>{p.bad}</div>
                </div>
                <div className="p-acts">
                  <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Hear it" onClick={() => say(p.good, p.voice)}><Volume2 className="icon" /></button>
                  <button className="btn btn-ghost btn-sm btn-icon" type="button" aria-label="Remove phrase" onClick={() => remove(p)}><Trash2 className="icon" /></button>
                </div>
                {p.why && <p className={`p-why${p.explain === 'km' ? ' km' : ''}`}>{p.why}</p>}
                <div className="p-meta">
                  <span className="badge">{L?.name || p.lang}</span>
                  <span>{p.topic} · {agoLabel(p)}</span>
                  <Dots n={p.right || 0} />
                  {st === 'due' ? <span className="p-due">Review today</span> : st === 'learned' ? <span className="p-learned">Learned</span> : <span>Next review {nextLabel(p)}</span>}
                </div>
              </div>
            );
          })}
        </div>

        <div className="note note-info" style={{ marginTop: 20 }}><Info className="icon" /><div><b>Saved on this device</b>Your phrases stay in this browser. Clearing browser data removes them.</div></div>
      </section>
    </div>
  );
}

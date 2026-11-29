'use client';

import 'regenerator-runtime/runtime';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Mic, MicOff, ArrowUp } from 'lucide-react';
import { useToast } from './Toast';

/**
 * The prototype's prompt box. `big` = home page version, otherwise the compact chat composer.
 * Enter sends, Shift+Enter adds a line, the textarea grows up to 200px.
 */
const PromptBox = forwardRef(function PromptBox({ big = false, value, onChange, onSubmit, disabled = false, autoFocus = false }, ref) {
  const ta = useRef(null);
  const toast = useToast();
  const { transcript, listening, resetTranscript, browserSupportsSpeechRecognition } = useSpeechRecognition();
  const [base, setBase] = useState('');
  const [mounted, setMounted] = useState(false);

  useImperativeHandle(ref, () => ({ focus: () => ta.current && ta.current.focus() }));
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (autoFocus && ta.current) ta.current.focus(); }, [autoFocus]);

  // Grow with the content.
  useEffect(() => {
    const el = ta.current; if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 200) + 'px';
  }, [value]);

  // While listening, the spoken words are appended to what was already typed.
  useEffect(() => {
    if (listening) onChange((base ? base + ' ' : '') + transcript);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [transcript]);

  const toggleMic = () => {
    if (!browserSupportsSpeechRecognition) { toast('Voice input is not supported in this browser', MicOff); return; }
    if (listening) { SpeechRecognition.stopListening(); return; }
    setBase(value.trim()); resetTranscript();
    SpeechRecognition.startListening({ continuous: true });
  };

  const submit = (e) => {
    e.preventDefault();
    const v = value.trim();
    if (!v || disabled) { if (ta.current) ta.current.focus(); return; }
    if (listening) SpeechRecognition.stopListening();
    onSubmit(v);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit(e); }
  };

  const mic = (
    <button type="button" className={`btn btn-ghost ${big ? 'btn-sm ' : ''}btn-icon`} onClick={toggleMic}
      aria-label={listening ? 'Stop listening' : 'Speak'} aria-pressed={mounted ? listening : false}>
      {mounted && listening ? <MicOff className="icon" /> : <Mic className="icon" />}
    </button>
  );
  const send = <button className="btn btn-primary btn-icon" aria-label="Send" disabled={disabled}><ArrowUp className="icon" /></button>;

  if (big) {
    return (
      <form className="prompt-box" onSubmit={submit}>
        <textarea ref={ta} rows={2} placeholder="Ask DomAI anything…" aria-label="Message" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />
        <div className="prompt-tools">{mic}<span className="spacer" />{send}</div>
      </form>
    );
  }
  return (
    <form className="prompt-box compact" onSubmit={submit}>
      <textarea ref={ta} rows={1} placeholder="Message DomAI…" aria-label="Message" value={value} onChange={(e) => onChange(e.target.value)} onKeyDown={onKeyDown} />
      {mic}{send}
    </form>
  );
});

export default PromptBox;

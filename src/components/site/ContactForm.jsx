'use client';

import { useRef, useState } from 'react';
import { MailCheck, TriangleAlert } from 'lucide-react';

/**
 * There is no mail backend. When NEXT_PUBLIC_CONTACT_EMAIL is set, sending opens the
 * visitor's email app with the message filled in; otherwise the form says it isn't
 * connected yet instead of pretending the message was sent.
 */
export default function ContactForm() {
  const to = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  const [v, setV] = useState({ name: '', email: '', topic: 'General question', msg: '' });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(null); // 'opened' | 'unavailable'
  const refs = { name: useRef(null), email: useRef(null), msg: useRef(null) };

  const submit = (e) => {
    e.preventDefault();
    const next = {
      name: !v.name.trim(),
      email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email),
      msg: v.msg.trim().length < 10,
    };
    setErr(next);
    const firstBad = ['name', 'email', 'msg'].find((k) => next[k]);
    if (firstBad) { refs[firstBad].current.focus(); return; }
    if (!to) { setDone('unavailable'); return; }
    const body = `${v.msg}\n\n— ${v.name} (${v.email})`;
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(`[DomAI] ${v.topic}`)}&body=${encodeURIComponent(body)}`;
    setDone('opened');
  };

  if (done === 'opened') {
    return <div className="note note-success"><MailCheck className="icon" /><div><b>Almost done</b>Your email app should open with the message filled in. Press send there to reach us.</div></div>;
  }

  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  return (
    <form className="stack gap5" onSubmit={submit} noValidate>
      {done === 'unavailable' && <div className="note note-warning"><TriangleAlert className="icon" /><div><b>The contact form isn&apos;t connected yet</b>Your message wasn&apos;t sent. Please try again later.</div></div>}
      <div className={`field${err.name ? ' has-error' : ''}`}><label className="label" htmlFor="cName">Name</label><input ref={refs.name} className="input" id="cName" autoComplete="name" value={v.name} onChange={set('name')} /><span className="help" hidden={!err.name}>Please enter your name.</span></div>
      <div className={`field${err.email ? ' has-error' : ''}`}><label className="label" htmlFor="cEmail">Email</label><input ref={refs.email} className="input" id="cEmail" type="email" autoComplete="email" placeholder="name@example.com" value={v.email} onChange={set('email')} /><span className="help" hidden={!err.email}>Enter a full email address, like name@example.com.</span></div>
      <div className="field"><label className="label" htmlFor="cTopic">Topic</label><select className="select" id="cTopic" value={v.topic} onChange={set('topic')}><option>General question</option><option>Feedback</option><option>Bug report</option><option>Partnership</option></select></div>
      <div className={`field${err.msg ? ' has-error' : ''}`}><label className="label" htmlFor="cMsg">Message</label><textarea ref={refs.msg} className="textarea" id="cMsg" value={v.msg} onChange={set('msg')} /><span className="help" hidden={!err.msg}>Please write at least 10 characters.</span></div>
      <div><button className="btn btn-primary">Send message</button></div>
    </form>
  );
}

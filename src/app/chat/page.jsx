'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PanelLeft, Ellipsis, Pencil, Copy, Settings2, Trash2, Volume2, RefreshCw, WifiOff, Info, SquarePen, Search } from 'lucide-react';
import { sendMessage, startNewChat, loadConversation, rewindLastExchange } from '../../service/gemini';
import { track } from '../../utils/analytics';
import { getHistory, saveOrUpdateChat, deleteChat, renameChat, clearHistory, whenLabel } from '../../service/chatHistory';
import PromptBox from '../../components/site/PromptBox';
import ChatMarkdown from '../../components/site/ChatMarkdown';
import Modal from '../../components/site/Modal';
import Menu from '../../components/site/Menu';
import { AiMark } from '../../components/site/Logo';
import { useToast } from '../../components/site/Toast';
import { STARTERS, PENDING_KEY } from '../../components/site/starters';
import { MODELS, DEFAULT_MODEL_ID, MODEL_STORAGE_KEY, getModelById, isAllowedModel } from '../../data/models';
import { CHAT_LANGUAGES as LANGUAGES, isChatLanguage } from '../../data/chatLanguages';

const SETTINGS_KEY = 'domai-chat-settings';
const newId = () => Date.now() + Math.random();

// The model choice keeps its own key (shared with the earlier model selector).
function readModel() {
  try { const m = localStorage.getItem(MODEL_STORAGE_KEY); return isAllowedModel(m) ? m : DEFAULT_MODEL_ID; } catch (e) { return DEFAULT_MODEL_ID; }
}
function readSettings() {
  try {
    const s = { speak: false, lang: 'English', ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}'), model: readModel() };
    // A language no longer offered (e.g. an old "Thai" setting) goes back to English.
    return isChatLanguage(s.lang) ? s : { ...s, lang: 'English' };
  }
  catch (e) { return { speak: false, lang: 'English', model: DEFAULT_MODEL_ID }; }
}
function speak(text) {
  try { const u = new SpeechSynthesisUtterance(text.replace(/[*`#>_-]/g, '')); speechSynthesis.cancel(); speechSynthesis.speak(u); return true; }
  catch (e) { return false; }
}

/* ── sidebar (also used in the mobile drawer) ── */
function Side({ history, activeId, onNew, onOpen, onDelete }) {
  const [q, setQ] = useState('');
  const groups = useMemo(() => {
    const g = {};
    history.filter((c) => c.title.toLowerCase().includes(q.toLowerCase())).forEach((c) => { const k = whenLabel(c.timestamp); (g[k] = g[k] || []).push(c); });
    return g;
  }, [history, q]);
  return (
    <>
      <div className="cl-side-head">
        <button className="btn btn-ghost" onClick={onNew}><SquarePen className="icon" />New chat</button>
        <div className="input-wrap"><Search className="icon" /><input className="input" placeholder="Search chats" aria-label="Search chats" style={{ height: 36, background: 'var(--surface)' }} value={q} onChange={(e) => setQ(e.target.value)} /></div>
      </div>
      <div className="cl-hist">
        {history.length ? Object.keys(groups).map((label) => (
          <React.Fragment key={label}>
            <h6>{label}</h6>
            {groups[label].map((c) => (
              <div key={c.id} className={`cl-item${c.id === activeId ? ' is-active' : ''}`} onClick={() => onOpen(c)} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter') onOpen(c); }}>
                <span>{c.title}</span>
                <button className="btn btn-ghost btn-sm btn-icon" aria-label="Delete chat" onClick={(e) => { e.stopPropagation(); onDelete(c); }}><Trash2 className="icon" /></button>
              </div>
            ))}
          </React.Fragment>
        )) : <p className="faint" style={{ fontSize: 14, padding: '16px 12px' }}>No chats yet. Start one and it will show up here.</p>}
      </div>
    </>
  );
}

export default function ChatPage() {
  const toast = useToast();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [settings, setSettings] = useState({ speak: false, lang: 'English', model: DEFAULT_MODEL_ID });
  const [drawer, setDrawer] = useState(false);
  const [dialog, setDialog] = useState(null); // {type:'rename'|'delete'|'settings'|'clear', chat?}
  const abortRef = useRef(null);
  const threadRef = useRef(null);
  const boxRef = useRef(null);
  const activeRef = useRef(null);
  activeRef.current = activeId;

  const refresh = () => setHistory(getHistory());
  const activeChat = history.find((c) => c.id === activeId);

  const persist = (msgs) => {
    const clean = msgs.filter((m) => !m.isError);
    if (!clean.length) return;
    const id = saveOrUpdateChat(clean, activeRef.current);
    if (id && id !== activeRef.current) { activeRef.current = id; setActiveId(id); }
    refresh();
  };

  const cancel = () => { if (abortRef.current) { abortRef.current.abort(); abortRef.current = null; } };

  const ask = useCallback(async (text, base) => {
    cancel();
    const controller = new AbortController();
    abortRef.current = controller;
    const withUser = [...base, { id: newId(), text, sender: 'user' }];
    setMessages(withUser);
    setLoading(true);
    const prefs = readSettings();
    const reply = await sendMessage(text, controller.signal, { language: prefs.lang, model: prefs.model });
    if (abortRef.current !== controller) return; // superseded or cancelled
    abortRef.current = null;
    setLoading(false);
    if (reply === null) return;
    const failed = typeof reply !== 'string' || reply.startsWith('Error:');
    track('chat_message', { model: prefs.model || 'default', language: prefs.lang || 'auto', ok: !failed });
    const next = [...withUser, failed ? { id: newId(), text: '', sender: 'model', isError: true } : { id: newId(), text: reply, sender: 'model' }];
    setMessages(next);
    persist(next);
    if (!failed && prefs.speak) speak(reply);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // First load: history, settings, and a message handed over from the home page.
  useEffect(() => {
    refresh();
    setSettings(readSettings());
    startNewChat();
    let pending = null;
    try { pending = sessionStorage.getItem(PENDING_KEY); sessionStorage.removeItem(PENDING_KEY); } catch (e) { /* blocked */ }
    if (pending) ask(pending, []);
    return cancel;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { const t = threadRef.current; if (t) t.scrollTop = t.scrollHeight; }, [messages, loading]);

  // Escape closes the mobile history drawer, like the dialogs.
  useEffect(() => {
    if (!drawer) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setDrawer(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawer]);

  const send = (text) => { setInput(''); ask(text, messages); };

  const newChat = () => {
    cancel(); setLoading(false); setDrawer(false);
    startNewChat(); setMessages([]); setActiveId(null); activeRef.current = null;
    setTimeout(() => boxRef.current && boxRef.current.focus(), 0);
  };
  const openChat = (c) => {
    cancel(); setLoading(false); setDrawer(false);
    loadConversation(c.messages); setMessages(c.messages); setActiveId(c.id); activeRef.current = c.id;
  };
  const retry = () => {
    const lastUser = [...messages].reverse().find((m) => m.sender === 'user');
    if (!lastUser) return;
    rewindLastExchange();
    const base = messages.slice(0, messages.lastIndexOf(lastUser));
    ask(lastUser.text, base);
  };

  const copy = (text) => navigator.clipboard.writeText(text).then(() => toast('Copied'), () => toast('Couldn\'t copy'));
  const close = () => setDialog(null);

  /* dialogs */
  const [renameValue, setRenameValue] = useState('');
  const [renameError, setRenameError] = useState(false);
  const [draft, setDraft] = useState(settings);
  const openRename = () => { setRenameValue(activeChat ? activeChat.title : ''); setRenameError(false); setDialog({ type: 'rename' }); };
  const openSettings = () => { setDraft(settings); setDialog({ type: 'settings' }); };
  const confirmDelete = (chat) => { setDrawer(false); setDialog({ type: 'delete', chat }); };

  const empty = messages.length === 0 && !loading;
  const lastModelIndex = messages.map((m) => m.sender).lastIndexOf('model');

  return (
    <div className="cl">
      <aside className="cl-side"><Side history={history} activeId={activeId} onNew={newChat} onOpen={openChat} onDelete={confirmDelete} /></aside>

      <section className="cl-main">
        <div className="cl-head">
          <button className="btn btn-ghost btn-icon cl-hist-btn" onClick={() => setDrawer(true)} aria-label="Chat history"><PanelLeft className="icon" /></button>
          <h4>{activeChat ? activeChat.title : ''}</h4>
          {activeChat ? (
            <Menu label="Chat options" trigger={<Ellipsis className="icon" />}>
              <button onClick={openRename}><Pencil className="icon" />Rename</button>
              <button onClick={() => copy(messages.filter((m) => !m.isError).map((m) => `${m.sender === 'user' ? 'You' : 'DomAI'}: ${m.text}`).join('\n\n'))}><Copy className="icon" />Copy conversation</button>
              <button onClick={openSettings}><Settings2 className="icon" />Settings</button>
              <hr />
              <button className="danger" onClick={() => confirmDelete(activeChat)}><Trash2 className="icon" />Delete</button>
            </Menu>
          ) : (
            <button className="btn btn-ghost btn-icon" onClick={openSettings} aria-label="Settings"><Settings2 className="icon" /></button>
          )}
        </div>

        <div className="cl-thread" ref={threadRef}>
          <div className={`cl-in${empty ? ' cl-empty' : ''}`}>
            {empty ? (
              <>
                <h1 className="display">What can I help with?</h1>
                <div className="starter">
                  {STARTERS.map(([label, , prompt]) => <button key={label} onClick={() => send(prompt)}><b>{label}</b>{prompt}</button>)}
                </div>
              </>
            ) : (
              <div className="chat">
                {messages.map((m, i) => {
                  if (m.sender === 'user') return <div key={m.id} className="msg-user">{m.text}</div>;
                  if (m.isError) return (
                    <div key={m.id} className="note note-danger"><WifiOff className="icon" />
                      <div style={{ flex: 1 }}><b>DomAI couldn&apos;t reply</b>Check your connection and try again.
                        <div style={{ marginTop: 10 }}><button className="btn btn-secondary btn-sm" onClick={retry} disabled={loading || i !== messages.length - 1}><RefreshCw className="icon" />Retry</button></div>
                      </div>
                    </div>
                  );
                  return (
                    <div key={m.id} className="msg-ai"><AiMark />
                      <div className="ai-body">
                        <ChatMarkdown text={m.text} />
                        <div className="msg-actions">
                          <button className="btn btn-ghost btn-sm btn-icon" aria-label="Copy" onClick={() => copy(m.text)}><Copy className="icon" /></button>
                          <button className="btn btn-ghost btn-sm btn-icon" aria-label="Read aloud" onClick={() => { if (!speak(m.text)) toast('Audio is not available in this browser'); }}><Volume2 className="icon" /></button>
                          {i === lastModelIndex && i === messages.length - 1 && (
                            <button className="btn btn-ghost btn-sm btn-icon" aria-label="Regenerate" disabled={loading} onClick={retry}><RefreshCw className="icon" /></button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {loading && <div className="msg-ai"><AiMark /><div className="typing" aria-label="DomAI is typing"><i /><i /><i /></div></div>}
              </div>
            )}
          </div>
        </div>

        <div className="cl-compose">
          <div className="cl-in">
            <PromptBox ref={boxRef} value={input} onChange={setInput} onSubmit={send} disabled={loading} autoFocus />
            <p className="help" style={{ textAlign: 'center', marginTop: 8 }}>DomAI can make mistakes. Check important information.</p>
          </div>
        </div>
      </section>

      {drawer && (
        <>
          <div className="drawer-scrim" onClick={() => setDrawer(false)} />
          <aside className="drawer"><Side history={history} activeId={activeId} onNew={newChat} onOpen={openChat} onDelete={confirmDelete} /></aside>
        </>
      )}

      <Modal open={dialog?.type === 'rename'} title="Rename chat" onClose={close} okLabel="Save"
        onOk={() => { const v = renameValue.trim(); if (!v) { setRenameError(true); return; } renameChat(activeId, v); refresh(); close(); toast('Chat renamed'); }}>
        <div className={`field${renameError ? ' has-error' : ''}`}>
          <label className="label" htmlFor="rn">Name</label>
          <input className="input" id="rn" maxLength={60} value={renameValue} onChange={(e) => setRenameValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') e.currentTarget.closest('.modal').querySelector('.btn-primary').click(); }} />
          <span className="help" hidden={!renameError}>Name can&apos;t be empty.</span>
        </div>
      </Modal>

      <Modal open={dialog?.type === 'delete'} title="Delete chat?" onClose={close} okLabel="Delete" danger
        onOk={() => { const c = dialog.chat; deleteChat(c.id); if (c.id === activeId) newChat(); refresh(); close(); toast('Chat deleted', Trash2); }}>
        <p className="muted">&quot;{dialog?.chat?.title}&quot; will be removed from this device. This can&apos;t be undone.</p>
      </Modal>

      <Modal open={dialog?.type === 'settings'} title="Settings" onClose={close} okLabel="Save"
        onOk={() => { setSettings(draft); try { const { model, ...rest } = draft; localStorage.setItem(SETTINGS_KEY, JSON.stringify(rest)); localStorage.setItem(MODEL_STORAGE_KEY, model); } catch (e) { /* blocked */ } close(); toast('Settings saved'); }}>
        <div className="stack gap6">
          <div className="field"><label className="label" htmlFor="sModel">Model</label>
            <select className="select" id="sModel" value={draft.model} onChange={(e) => setDraft({ ...draft, model: e.target.value })}>{MODELS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select>
            <span className="help">{getModelById(draft.model).description}</span>
          </div>
          <label className="switch"><input type="checkbox" checked={draft.speak} onChange={(e) => setDraft({ ...draft, speak: e.target.checked })} /><span className="track" />Read replies aloud</label>
          <div className="field"><label className="label" htmlFor="sLang">Reply language</label>
            <select className="select" id="sLang" value={draft.lang} onChange={(e) => setDraft({ ...draft, lang: e.target.value })}>{LANGUAGES.map((l) => <option key={l}>{l}</option>)}</select>
          </div>
          <div className="note note-info"><Info className="icon" /><div>Chats are saved in this browser only.</div></div>
          <button type="button" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start', color: 'var(--danger)' }} onClick={() => setDialog({ type: 'clear' })}><Trash2 className="icon" />Delete all chats</button>
        </div>
      </Modal>

      <Modal open={dialog?.type === 'clear'} title="Delete all chats?" onClose={close} okLabel="Delete all" danger
        onOk={() => { clearHistory(); newChat(); refresh(); close(); toast('All chats deleted', Trash2); }}>
        <p className="muted">All {history.length} chats will be removed from this device. This can&apos;t be undone.</p>
      </Modal>
    </div>
  );
}

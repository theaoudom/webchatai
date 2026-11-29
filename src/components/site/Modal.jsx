'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

/**
 * Prototype modal: backdrop click and Escape close it, focus moves to the first
 * field (or the close button) and returns to the opener afterwards.
 * `actions` is the footer; pass `cancelLabel={false}` to hide Cancel.
 */
export default function Modal({ open, title, onClose, children, okLabel, onOk, danger = false, cancelLabel = 'Cancel' }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const opener = document.activeElement;
    const el = ref.current;
    const first = el && (el.querySelector('input,select,textarea') || el.querySelector('[data-mclose]'));
    if (first) first.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      if (opener && document.body.contains(opener)) opener.focus();
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="backdrop" role="dialog" aria-modal="true" aria-labelledby="mT" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" ref={ref}>
        <div className="modal-head">
          <h3 id="mT">{title}</h3>
          <button className="btn btn-ghost btn-sm btn-icon" data-mclose onClick={onClose} aria-label="Close"><X className="icon" /></button>
        </div>
        <div>{children}</div>
        <div className="modal-foot">
          {cancelLabel !== false && <button className="btn btn-secondary" data-mclose onClick={onClose}>{cancelLabel}</button>}
          {okLabel && <button className={`btn ${danger ? 'btn-danger' : 'btn-primary'}`} onClick={onOk}>{okLabel}</button>}
        </div>
      </div>
    </div>
  );
}

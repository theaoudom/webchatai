'use client';

import { useEffect, useRef, useState } from 'react';

/** Dropdown menu: closes on outside click, Escape, or after choosing an item. */
export default function Menu({ trigger, label, children }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="menu-wrap" ref={wrap}>
      <button className="btn btn-ghost btn-icon" aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{trigger}</button>
      {open && <div className="menu" role="menu" onClick={(e) => { if (e.target.closest('button,a')) setOpen(false); }}>{children}</div>}
    </div>
  );
}

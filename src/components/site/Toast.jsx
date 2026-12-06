'use client';

import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const ToastContext = createContext(() => {});
let nextId = 1;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const dismiss = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  // action (optional): { label, onClick }, e.g. Undo. The toast then stays 5 s instead of 3.
  const toast = useCallback((message, Icon = CheckCircle2, action) => {
    const id = nextId++;
    setToasts((t) => [...t, { id, message, Icon, action }]);
    setTimeout(() => dismiss(id), action ? 5000 : 3000);
  }, [dismiss]);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toast-stack" aria-live="polite">
        {toasts.map(({ id, message, Icon, action }) => (
          <div className="toast" key={id}>
            <Icon className="icon" /><span>{message}</span>
            {action
              ? <button type="button" onClick={() => { dismiss(id); action.onClick(); }}>{action.label}</button>
              : <button type="button" onClick={() => dismiss(id)}>Dismiss</button>}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);

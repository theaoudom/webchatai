'use client';

import { useState } from 'react';
import { RefreshCw, WifiOff } from 'lucide-react';
import { useToast } from './Toast';

/** "Try again" on the offline page: reloads once the site can be reached again. */
export default function OfflineRetry() {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  async function retry() {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch('/manifest.webmanifest', { cache: 'no-store' });
      if (res.ok) { window.location.reload(); return; }
    } catch (e) { /* still offline */ }
    setBusy(false);
    toast('Still offline. Try again in a moment.', WifiOff);
  }
  return (
    <button className={`btn btn-primary${busy ? ' is-loading' : ''}`} type="button" onClick={retry}><RefreshCw className="icon" />Try again</button>
  );
}

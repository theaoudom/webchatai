'use client';

import { useEffect, useRef } from 'react';

/**
 * Labelled AdSense unit with reserved height (see the design system's ad rules).
 * Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT and a slot id are configured,
 * so no empty placeholder boxes ever show in production.
 */
export default function AdSlot({ kind = '', slot }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slotId = slot || process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !slotId || pushed.current) return;
    pushed.current = true;
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ad blocked */ }
  }, [client, slotId]);

  if (!client || !slotId) return null;
  const minHeight = kind === 'ad-rect' ? 250 : 100;
  return (
    <div className={`ad-slot ${kind}`}>
      <span className="ad-label">Advertisement</span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', minHeight, maxWidth: kind === 'ad-rect' ? 300 : undefined }}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={kind === 'ad-rect' ? 'rectangle' : 'auto'}
        data-full-width-responsive="true"
      />
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';

/**
 * Adds `.in` when the element scrolls into view (the `.reveal` CSS does the motion),
 * and counts up any `[data-count]` numbers inside it.
 */
export default function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        el.classList.add('in');
        io.disconnect();
        if (reduce) return;
        el.querySelectorAll('[data-count]').forEach((b) => {
          const to = Number(b.getAttribute('data-count'));
          const t0 = performance.now();
          const step = (t) => {
            const p = Math.min(1, (t - t0) / 1200);
            b.textContent = String(Math.round(to * (1 - (1 - p) ** 3)));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      });
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <Tag ref={ref} className={`reveal ${className}`.trim()} {...rest}>{children}</Tag>;
}

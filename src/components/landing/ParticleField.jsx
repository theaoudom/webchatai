'use client';

import { useEffect, useRef } from 'react';

/**
 * Drifting dots, linked by faint lines when close, gently pushed away by the cursor.
 * Fills its positioned parent. Pauses when off-screen; off for reduced motion.
 */
export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const host = cv && cv.parentElement;
    if (!cv || !host) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = cv.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    let dots = [];
    let W = 0;
    let H = 0;
    let visible = true;
    let raf = 0;

    const size = () => {
      W = host.clientWidth; H = host.clientHeight;
      cv.width = W * DPR; cv.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.round(Math.min(110, (W * H) / 14000));
      dots = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6, lime: Math.random() < 0.18,
      }));
    };
    const onMove = (e) => { const r = host.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };

    const frame = () => {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const dx = d.x - mouse.x; const dy = d.y - mouse.y; const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) { d.vx += (dx / dist) * 0.05; d.vy += (dy / dist) * 0.05; }
          d.vx *= 0.99; d.vy *= 0.99; d.vx += (Math.random() - 0.5) * 0.01; d.vy += (Math.random() - 0.5) * 0.01;
          d.x += d.vx; d.y += d.vy;
          if (d.x < 0) d.x = W; if (d.x > W) d.x = 0; if (d.y < 0) d.y = H; if (d.y > H) d.y = 0;
          for (let j = i + 1; j < dots.length; j++) {
            const e2 = dots[j]; const ax = d.x - e2.x; const ay = d.y - e2.y; const dd = ax * ax + ay * ay;
            if (dd < 12000) {
              ctx.strokeStyle = `rgba(139,116,255,${(0.22 * (1 - dd / 12000)).toFixed(3)})`;
              ctx.lineWidth = 0.6; ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(e2.x, e2.y); ctx.stroke();
            }
          }
          ctx.fillStyle = d.lime ? 'rgba(198,244,50,.85)' : 'rgba(179,164,255,.7)';
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2); ctx.fill();
        }
      }
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    io.observe(host);
    host.addEventListener('mousemove', onMove);
    host.addEventListener('mouseleave', onLeave);
    window.addEventListener('resize', size);
    size();
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      host.removeEventListener('mousemove', onMove); host.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('resize', size);
    };
  }, []);

  return <canvas className="field" ref={ref} aria-hidden="true" />;
}

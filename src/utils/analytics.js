// Google Analytics 4 events, in the browser. The gtag loader is added by app/layout.js only when
// NEXT_PUBLIC_GA_ID is set; without it (or with an ad blocker) track() does nothing.
// Page views are counted automatically by GA4 (enhanced measurement follows client-side navigation).
// Never send what people type (chat messages, topics, spoken lines): only choices and outcomes.

/** track('slides_generate', { count: 10, style: 'violet' }) */
export function track(name, params = {}) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') window.gtag('event', name, params);
  } catch (e) { /* analytics must never break the app */ }
}

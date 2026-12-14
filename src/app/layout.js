import Script from 'next/script';
import localFont from 'next/font/local';
import { JetBrains_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../components/site/Toast';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import TabBar from '../components/site/TabBar';
import { SITE_URL } from '../data/posts';
import './globals.css';

// Google AdSense publisher id (also exposed via the metadata `other` tag below).
const ADSENSE_CLIENT = 'ca-pub-5602570319866246';

// Google Analytics 4 measurement id (G-XXXXXXXXXX). Leave unset to turn analytics off. Events: utils/analytics.js.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Exposed as CSS variables; the design tokens (--font-sans, --font-display, --font-mono) point at them.
// Geist is self-hosted: Next 15.5's Google loader can't parse the font URLs Google now serves for it.
const sans = localFont({ src: './fonts/Geist-Variable.woff2', weight: '100 900', variable: '--nf-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--nf-mono', display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'DomAI',
  description: 'A free AI assistant for questions, writing and ideas, plus games for when you need a break.',
  verification: {
    google: '3U5spYtXAu0uOIhUX8xWToGizggVXFaImdwVFnV_7Jw',
  },
  other: {
    'google-adsense-account': ADSENSE_CLIENT,
  },
  appleWebApp: { capable: true, title: 'DomAI', statusBarStyle: 'default' },
};

// Set the theme before first paint so there's no flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('domai-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){}`;

// Installable app (PWA): keep the browser's install prompt for the Get the app page (it can arrive before
// React loads), remember when the app gets installed, and register the service worker (production only;
// in dev it is removed so it never serves stale dev files). See utils/install.js and public/sw.js.
const pwaScript = `(function(){var w=window,E='domai-install',K='domai-installed';function f(){w.dispatchEvent(new Event(E))}
w.addEventListener('beforeinstallprompt',function(e){e.preventDefault();w.__domaiInstall=e;try{localStorage.removeItem(K)}catch(x){}f()});
w.addEventListener('appinstalled',function(){w.__domaiInstall=null;if(w.gtag)w.gtag('event','app_installed');try{localStorage.setItem(K,'1')}catch(x){}f()});
if('serviceWorker' in navigator)${process.env.NODE_ENV === 'production'
  ? "w.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js')});"
  // dev: remove a worker left by a local production run, or it would serve stale dev files
  : "navigator.serviceWorker.getRegistrations().then(function(r){r.forEach(function(x){x.unregister()})});"}})()`;

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBFAFF' },
    { media: '(prefers-color-scheme: dark)', color: '#0F0C1F' },
  ],
};

const websiteJsonLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'DomAI', url: `${SITE_URL}/` };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: pwaScript }} />
        {/* Google AdSense loader as a plain tag, so the AdSense site check finds it in the HTML. */}
        <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`} crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>
            <SiteHeader />
            <main id="view">{children}</main>
            <SiteFooter />
            <TabBar />
          </ToastProvider>
        </ThemeProvider>
        <Analytics />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

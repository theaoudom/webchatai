import localFont from 'next/font/local';
import { JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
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
};

// Set the theme before first paint so there's no flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('domai-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){}`;

const websiteJsonLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'DomAI', url: `${SITE_URL}/` };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
        {/* Google AdSense loader: required by the "connect your site" step and
            for serving ads once the account is approved. */}
        <Script
          id="adsbygoogle-init"
          async
          strategy="afterInteractive"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
        />
        <Analytics />
      </body>
    </html>
  );
}

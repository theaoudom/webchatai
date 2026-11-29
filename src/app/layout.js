import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '../context/ThemeContext';
import { ToastProvider } from '../components/site/Toast';
import SiteHeader from '../components/site/SiteHeader';
import SiteFooter from '../components/site/SiteFooter';
import TabBar from '../components/site/TabBar';
import './globals.css';

// Exposed as CSS variables; the design tokens (--font-sans etc.) point at them.
const sans = Instrument_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--nf-sans', display: 'swap' });
const display = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--nf-display', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--nf-mono', display: 'swap' });

export const metadata = {
  title: 'DomAI',
  description: 'A free AI assistant for questions, writing and ideas, plus games for when you need a break.',
  icons: {
    icon: '/image/logo/Icon_chat.svg',
  },
  verification: {
    google: '3U5spYtXAu0uOIhUX8xWToGizggVXFaImdwVFnV_7Jw',
  },
  other: {
    'google-adsense-account': 'ca-pub-5602570319866246',
  },
};

// Set the theme before first paint so there's no flash of the wrong theme.
const themeScript = `try{var t=localStorage.getItem('domai-theme');document.documentElement.setAttribute('data-theme',t==='dark'?'dark':'light')}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${sans.variable} ${display.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
      </body>
    </html>
  );
}

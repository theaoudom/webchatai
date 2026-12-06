import Link from 'next/link';
import { WifiOff, MessageCircle, Gamepad2 } from 'lucide-react';
import OfflineRetry from '../../components/site/OfflineRetry';

// Shown by the service worker (public/sw.js) when there's no connection and the page isn't saved.
export const metadata = {
  title: 'You\'re offline · DomAI',
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <div className="container page">
      <div className="card empty offline">
        <div className="empty-ico"><WifiOff className="icon icon-lg" /></div>
        <h4>You&apos;re offline</h4>
        <p>Dom needs an internet connection to reply. Check your Wi-Fi or mobile data, then try again.</p>
        <div className="hstack gap2" style={{ justifyContent: 'center' }}>
          <OfflineRetry />
        </div>
        <div className="list offline-list">
          <div className="row"><div className="row-ico"><MessageCircle className="icon" /></div><div className="row-main"><div className="row-title">Your chats are safe</div><div className="row-sub" style={{ whiteSpace: 'normal' }}>They&apos;re saved on this device and will be here when you&apos;re back online.</div></div></div>
          <div className="row"><div className="row-ico"><Gamepad2 className="icon" /></div><div className="row-main"><div className="row-title" style={{ whiteSpace: 'normal' }}>Games you&apos;ve played before still work</div><div className="row-sub" style={{ whiteSpace: 'normal' }}>They run on your device, so you can play while you wait.</div></div><Link className="btn btn-ghost btn-sm" href="/games">Games</Link></div>
        </div>
      </div>
    </div>
  );
}

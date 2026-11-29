import { Download, ShieldCheck, Smartphone } from 'lucide-react';
import { apkInfoData } from '@/data/store-data';

// "Get the app" page. Version and size come from the real APK (parsed in app/store/page.jsx).
export function StorePageContent({ versionName, fileSize }) {
  const meta = ['Android only', versionName && `Version ${versionName}`, fileSize].filter(Boolean).join(' · ');
  const steps = [
    [Download, 'Download the APK', 'Tap "Download APK" on your Android phone.'],
    [ShieldCheck, 'Allow the install', 'If asked, allow your browser to install apps.'],
    [Smartphone, 'Open DomAI', 'Find it on your home screen.'],
  ];
  return (
    <div className="container page">
      <div className="grid g2" style={{ gap: 56, alignItems: 'center' }}>
        <div>
          <p className="eyebrow">Android</p>
          <h1 className="display" style={{ fontSize: 'clamp(40px,6vw,64px)', margin: '8px 0 16px' }}>DomAI, <em>in your pocket.</em></h1>
          <p className="lead">The same AI chat and games in a full-screen Android app.</p>
          <div className="hstack gap3" style={{ marginTop: 32 }}>
            <a className="btn btn-primary btn-lg" href={apkInfoData.downloadLink} download><Download className="icon" />Download APK</a>
          </div>
          <p className="help" style={{ marginTop: 12 }}>{meta}. You may need to allow installs from your browser.</p>
        </div>
        <div className="panel-soft">
          <h3 style={{ marginBottom: 20 }}>How to install</h3>
          <div className="list">
            {steps.map(([Icon, title, sub]) => (
              <div className="row" key={title}><div className="row-ico"><Icon className="icon" /></div><div className="row-main"><div className="row-title">{title}</div><div className="row-sub" style={{ whiteSpace: 'normal' }}>{sub}</div></div></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

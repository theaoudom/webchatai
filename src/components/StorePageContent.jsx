'use client';

import { useEffect, useState } from 'react';
import { Download, Info, Copy, CheckCircle2, Maximize, Smartphone, Zap, Sparkles, Share, SquarePlus, Package, ShieldCheck } from 'lucide-react';
import { apkInfoData } from '@/data/store-data';
import { useToast } from './site/Toast';
import { installState, promptInstall, isMacSafari, INSTALL_EVENT } from '../utils/install';
import { track } from '../utils/analytics';

// "Get the app" page: install DomAI from the browser (PWA), with the Android APK as another way.
// Version and size come from the real APK (parsed in app/store/page.jsx).
export function StorePageContent({ versionName, fileSize }) {
  const toast = useToast();
  const [state, setState] = useState(null); // null until mounted | can | ios | no | done
  useEffect(() => {
    const update = () => setState(installState());
    update();
    window.addEventListener(INSTALL_EVENT, update);
    return () => window.removeEventListener(INSTALL_EVENT, update);
  }, []);

  async function install() {
    const outcome = await promptInstall();
    track('app_install_prompt', { outcome });
    if (outcome === 'accepted') { setState('done'); toast('DomAI is installed'); }
    else if (outcome === 'unavailable') {
      toast(isMacSafari() ? 'In Safari, choose File › Add to Dock.' : 'Open your browser menu and choose Install app or Add to Home screen.', Info);
    }
  }

  async function copyLink() {
    try { await navigator.clipboard.writeText('https://dom-ai.xyz'); toast('Link copied'); }
    catch (e) { toast('Couldn\'t copy. The link is dom-ai.xyz', Info); }
  }

  const apkMeta = ['Android only', versionName && `Version ${versionName}`, fileSize].filter(Boolean).join(' · ');
  const get = [
    [Maximize, 'Full screen', 'No address bar or tabs. Just DomAI.'],
    [Smartphone, 'On your home screen', 'Open it in one tap. Press and hold the icon to jump to Chat, Slides or Speak.'],
    [Zap, 'Opens fast', 'Pages you\'ve opened before load from your device.'],
    [Sparkles, 'Everything in one app', 'Chat, AI Slides, Speak with Dom and the games. Updates arrive on their own.'],
  ];
  const apkSteps = [
    [Download, 'Download the APK', 'Tap "Download APK" on your Android phone.'],
    [ShieldCheck, 'Allow the install', 'If asked, allow your browser to install apps.'],
    [Smartphone, 'Open DomAI', 'Find it on your home screen.'],
  ];
  const ios = state === 'ios';

  return (
    <div className="container page">
      <div className="grid g2" style={{ gap: 56, alignItems: 'center' }}>
        <div>
          <p className="eyebrow">Get the app</p>
          <h1 className="display" style={{ fontSize: 'clamp(40px,6vw,64px)', margin: '8px 0 16px' }}>DomAI, <em>in your pocket.</em></h1>
          <p className="lead">Install DomAI on your phone or computer. It opens full screen from your home screen, like any other app.</p>

          {state === 'can' && (
            <div className="install-cta">
              <button className="btn btn-primary btn-lg" type="button" onClick={install}><Download className="icon" />Install DomAI</button>
              <p className="help">Free. No app store and no sign-up.</p>
            </div>
          )}
          {ios && (
            <div className="install-cta">
              <div className="note note-info"><Info className="icon" /><div><b>On iPhone and iPad, add it from the Share menu</b>Follow the 3 steps on this page. It takes a few seconds.</div></div>
            </div>
          )}
          {state === 'no' && (
            <div className="install-cta">
              <div className="note note-info"><Info className="icon" /><div><b>This browser can&apos;t install apps</b>Open dom-ai.xyz in Chrome, Edge or Safari to install DomAI. You can keep using it here in the browser.</div></div>
              <div className="hstack gap2" style={{ marginTop: 16 }}><button className="btn btn-secondary" type="button" onClick={copyLink}><Copy className="icon" />Copy link</button></div>
            </div>
          )}
          {state === 'done' && (
            <div className="install-cta">
              <span className="installed-badge"><CheckCircle2 className="icon" />DomAI is installed</span>
              <p className="help">Open it from your home screen or your list of apps.</p>
            </div>
          )}
        </div>

        {ios ? (
          <div className="panel-soft">
            <h3 style={{ marginBottom: 20 }}>Add DomAI to your home screen</h3>
            <ol className="ios-steps">
              <li><span>Tap <span className="key"><Share className="icon" />Share</span> at the bottom of Safari.</span></li>
              <li><span>Scroll down and tap <span className="key"><SquarePlus className="icon" />Add to Home Screen</span>.</span></li>
              <li><span>Tap <span className="key">Add</span>. DomAI appears on your home screen.</span></li>
            </ol>
            <p className="help" style={{ marginTop: 12 }}>Using Chrome on iPhone? Tap Share in the address bar, then Add to Home Screen.</p>
          </div>
        ) : (
          <div className="panel-soft">
            <h3 style={{ marginBottom: 20 }}>What you get</h3>
            <div className="list">
              {get.map(([Icon, title, sub]) => (
                <div className="row" key={title}><div className="row-ico"><Icon className="icon" /></div><div className="row-main"><div className="row-title">{title}</div><div className="row-sub" style={{ whiteSpace: 'normal' }}>{sub}</div></div></div>
              ))}
            </div>
            <p className="help" style={{ marginTop: 12 }}>Chat, Slides and Speak need an internet connection.</p>
          </div>
        )}
      </div>

      {!ios && (
        <section className="other-ways">
          <p className="eyebrow">Other ways</p>
          <div className="card" style={{ marginTop: 12 }}>
            <div className="hstack gap4" style={{ flexWrap: 'nowrap', alignItems: 'flex-start' }}>
              <div className="row-ico"><Package className="icon" /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: 'var(--fs-lg)' }}>Android app file (APK)</h3>
                <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>Prefer a downloaded app? The APK has the same chat and games. {apkMeta}</p>
                <details>
                  <summary>How to install the APK</summary>
                  <div className="list" style={{ marginTop: 12 }}>
                    {apkSteps.map(([Icon, title, sub]) => (
                      <div className="row" key={title}><div className="row-ico"><Icon className="icon" /></div><div className="row-main"><div className="row-title">{title}</div><div className="row-sub" style={{ whiteSpace: 'normal' }}>{sub}</div></div></div>
                    ))}
                  </div>
                </details>
              </div>
              <a className="btn btn-secondary apk-lg" href={apkInfoData.downloadLink} download onClick={() => track('apk_download')}><Download className="icon" />Download APK</a>
            </div>
            <a className="btn btn-secondary apk-sm" style={{ marginTop: 16, width: '100%' }} href={apkInfoData.downloadLink} download onClick={() => track('apk_download')}><Download className="icon" />Download APK</a>
          </div>
        </section>
      )}
    </div>
  );
}

import Link from 'next/link';

export const metadata = { title: 'Page not found · DomAI' };

export default function NotFound() {
  return (
    <div className="container page" style={{ textAlign: 'center', padding: '120px 16px' }}>
      <p className="display" style={{ fontSize: 96 }}>404</p>
      <h1 style={{ fontSize: 28, margin: '16px 0 8px' }}>Page not found</h1>
      <p className="muted" style={{ marginBottom: 32 }}>The link may be broken or the page may have moved.</p>
      <div className="hstack gap3" style={{ justifyContent: 'center' }}>
        <Link className="btn btn-primary" href="/">Go home</Link>
        <Link className="btn btn-secondary" href="/chat">Open chat</Link>
      </div>
    </div>
  );
}

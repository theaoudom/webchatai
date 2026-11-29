import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import AdSlot from './AdSlot';
import { posts, getPost } from '../../data/posts';

export default function ArticleLayout({ slug, children }) {
  const p = getPost(slug);
  const rel = posts.filter((x) => x.slug !== slug);
  return (
    <div className="container page">
      <Link className="back" href="/blog"><ArrowLeft className="icon" />All articles</Link>
      <div className="art">
        <article>
          <p className="eyebrow">{p.cat}</p>
          <h1 className="display" style={{ fontSize: 'clamp(36px,6vw,56px)', margin: '12px 0 16px' }}>{p.title}</h1>
          <p className="faint" style={{ fontSize: 14, marginBottom: 40 }}>{p.author} · {p.date} · {p.read} read</p>
          <div className="prose">{children}</div>
          <div className="panel-soft" style={{ marginTop: 40, display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: 200 }}><h4>Try it yourself</h4><p className="muted" style={{ fontSize: 14 }}>Ask DomAI a question about what you just read.</p></div>
            <Link className="btn btn-primary" href="/chat">Open chat</Link>
          </div>
        </article>
        <aside className="art-side" style={{ position: 'sticky', top: 84 }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>More articles</p>
          {rel.map((r) => <Link key={r.slug} className="post" href={`/blog/${r.slug}`}><h4 style={{ fontSize: 15 }}>{r.title}</h4></Link>)}
          <AdSlot kind="ad-rect" />
        </aside>
      </div>
    </div>
  );
}

export function articleMetadata(slug, description) {
  const p = getPost(slug);
  return { title: `${p.title} - DomAI Blog`, description: description || p.excerpt };
}

export { AdSlot };

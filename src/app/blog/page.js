import Link from 'next/link';
import BlogList from '../../components/site/BlogList';
import AdSlot from '../../components/site/AdSlot';
import { posts } from '../../data/posts';

export const metadata = {
  alternates: { canonical: '/blog' },
  title: 'Blog - DomAI',
  description: 'Read the latest articles and news from DomAI about Artificial Intelligence, chatbots, and technology.',
};

export default function BlogIndex() {
  const [f, ...rest] = posts;
  return (
    <div className="container page">
      <div className="page-head">
        <p className="eyebrow">Blog</p>
        <h1>Notes on AI</h1>
        <p className="lead">Guides and articles about AI chat, prompts, and technology.</p>
      </div>
      <Link className="card card-hover" href={`/blog/${f.slug}`} style={{ padding: 40 }}>
        <span className="badge badge-accent"><span className="dot" />Featured</span>
        <h2 className="display" style={{ fontSize: 'clamp(32px,5vw,48px)', margin: '16px 0 12px', maxWidth: '20ch' }}>{f.title}</h2>
        <p className="muted" style={{ maxWidth: '60ch' }}>{f.excerpt}</p>
        <p className="faint" style={{ fontSize: 14, marginTop: 16 }}>{f.date} · {f.read} read</p>
      </Link>
      <AdSlot />
      <BlogList posts={rest} />
    </div>
  );
}

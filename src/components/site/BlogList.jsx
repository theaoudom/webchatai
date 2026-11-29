'use client';

import { useState } from 'react';
import { PostRow } from './Cards';

export default function BlogList({ posts }) {
  const cats = ['All', ...new Set(posts.map((p) => p.cat))];
  const [c, setC] = useState('All');
  const list = posts.filter((p) => c === 'All' || p.cat === c);
  return (
    <>
      <div className="tabs" role="tablist" style={{ marginBottom: 8 }}>
        {cats.map((t) => <button key={t} className="tab" role="tab" aria-selected={c === t} onClick={() => setC(t)}>{t}</button>)}
      </div>
      {list.length ? list.map((p) => <PostRow key={p.slug} post={p} />) : <div className="empty"><p>No other articles in this category yet.</p></div>}
    </>
  );
}

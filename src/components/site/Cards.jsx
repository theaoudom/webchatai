import Link from 'next/link';
import { Layers, Grid3x3, Keyboard, CircleDot, Ship, Grid2x2 } from 'lucide-react';

export const GAME_ICONS = { layers: Layers, 'grid-3x3': Grid3x3, keyboard: Keyboard, 'circle-dot': CircleDot, ship: Ship, 'grid-2x2': Grid2x2 };

export function GameCard({ game, hidden }) {
  const Icon = GAME_ICONS[game.icon];
  return (
    <Link className="card card-hover game" href={`/games/${game.id}`} data-cat={game.cat} hidden={hidden}>
      <div className={`game-art ${game.tint}`}><Icon className="icon" /></div>
      <div className="game-body"><h4>{game.title}</h4><p>{game.short}</p></div>
    </Link>
  );
}

export function PostRow({ post }) {
  return (
    <Link className="post" href={`/blog/${post.slug}`}>
      <span className="post-meta">{post.cat} · {post.date} · {post.read} read</span>
      <h4>{post.title}</h4>
      <p>{post.excerpt}</p>
    </Link>
  );
}

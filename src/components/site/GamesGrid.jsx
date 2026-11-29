'use client';

import { useState } from 'react';
import { GameCard } from './Cards';

const FILTERS = [['all', 'All'], ['ai', 'vs AI'], ['words', 'Words'], ['memory', 'Memory'], ['speed', 'Speed']];

export default function GamesGrid({ games }) {
  const [f, setF] = useState('all');
  return (
    <>
      <div className="chips" style={{ marginBottom: 24 }}>
        {FILTERS.map(([key, label]) => (
          <button key={key} className="chip" aria-pressed={f === key} onClick={() => setF(key)}>{label}</button>
        ))}
      </div>
      <div className="grid g3">
        {games.map((g) => <GameCard key={g.id} game={g} hidden={!(f === 'all' || g.cat === f)} />)}
      </div>
    </>
  );
}

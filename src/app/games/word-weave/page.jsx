import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import WordWeave from '@/components/WordWeave';

export const metadata = gameMetadata('word-weave');

export default function Page() {
  return (
    <GameFrame id="word-weave">
      <div className="w-full max-w-lg mx-auto">
        <WordWeave />
      </div>
    </GameFrame>
  );
}

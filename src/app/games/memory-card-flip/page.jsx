import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import MemoryCardFlip from '@/components/MemoryCardFlip';

export const metadata = gameMetadata('memory-card-flip');

export default function Page() {
  return (
    <GameFrame id="memory-card-flip">
      <div className="w-full max-w-lg mx-auto">
        <MemoryCardFlip />
      </div>
    </GameFrame>
  );
}

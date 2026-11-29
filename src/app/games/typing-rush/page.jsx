import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import TypingRush from '@/components/TypingRush';

export const metadata = gameMetadata('typing-rush');

export default function Page() {
  return (
    <GameFrame id="typing-rush">
      <div className="w-full max-w-2xl mx-auto">
        <TypingRush />
      </div>
    </GameFrame>
  );
}

import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import Game2048Race from '@/components/Game2048Race';

export const metadata = gameMetadata('2048-race');

export default function Page() {
  return (
    <GameFrame id="2048-race">
      <div className="w-full  mx-auto">
        <Game2048Race />
      </div>
    </GameFrame>
  );
}

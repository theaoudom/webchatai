import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import Battleship from '@/components/Battleship';

export const metadata = gameMetadata('battleship');

export default function Page() {
  return (
    <GameFrame id="battleship">
      <div className="w-full  mx-auto">
        <Battleship />
      </div>
    </GameFrame>
  );
}

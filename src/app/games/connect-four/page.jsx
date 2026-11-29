import GameFrame, { gameMetadata } from '@/components/site/GameFrame';
import ConnectFour from '@/components/ConnectFour';

export const metadata = gameMetadata('connect-four');

export default function Page() {
  return (
    <GameFrame id="connect-four">
      <div className="w-full max-w-lg mx-auto">
        <ConnectFour />
      </div>
    </GameFrame>
  );
}

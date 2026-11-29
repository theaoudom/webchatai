// `short`, `cat`, `tag`, `icon` and `tint` drive the new game cards and filters.
export const games = [
    {
        id: 'memory-card-flip',
        title: 'Memory Card Flip',
        description: 'Test your memory with this classic card-matching game.',
        short: 'Classic card matching.',
        cat: 'memory', tag: 'Memory', icon: 'layers', tint: 't-violet',
        howTo: 'Choose 1 or 2 players and a level, then flip two cards at a time. Matching pairs stay face up. Find every pair in as few turns as you can.',
        imageUrl: '/image/games/memory-game.svg',
    },
    {
        id: 'word-weave',
        title: 'Word Weave',
        description: 'Find and connect letters to form words in the grid.',
        short: 'Connect letters into words.',
        cat: 'words', tag: 'Words', icon: 'grid-3x3', tint: 't-lime',
        imageUrl: '/image/games/word-weave.svg',
    },
    {
        id: 'typing-rush',
        title: 'Typing Rush',
        description: 'Type the falling words before they hit the bottom!',
        short: 'Beat the falling words.',
        cat: 'speed', tag: 'Speed', icon: 'keyboard', tint: 't-amber',
        imageUrl: '/image/games/typing-rush.svg',
    },
    {
        id: 'connect-four',
        title: 'Connect Four vs AI',
        description: 'Drop your discs and outsmart the AI. First to connect 4 in a row wins!',
        short: 'Outsmart the AI.',
        cat: 'ai', tag: 'vs AI', icon: 'circle-dot', tint: 't-pink',
        imageUrl: '/image/games/connect-four.svg',
    },
    {
        id: 'battleship',
        title: 'Battleship Command',
        description: 'Command your fleet and destroy the enemy ships before they sink yours.',
        short: 'Sink the fleet first.',
        cat: 'ai', tag: 'vs AI', icon: 'ship', tint: 't-sky',
        imageUrl: '/image/games/battleship.svg',
    },
    {
        id: '2048-race',
        title: '2048 Race',
        description: 'Race against an AI to reach the 2048 tile first!',
        short: 'Race an AI to 2048.',
        cat: 'ai', tag: 'vs AI', icon: 'grid-2x2', tint: 't-mint',
        imageUrl: '/image/games/2048-race.svg',
    },
];

export const getGame = (id) => games.find((g) => g.id === id);

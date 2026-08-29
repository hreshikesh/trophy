import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { C, FONT_DISPLAY, FONT_MONO } from '../../shared/constants';

const TROPHIES = [
  { img: '/trophy1.png', title: 'INRC Rally Gopuram Trophy' },
  { img: '/trophy3.png', title: 'The Apex Twisted Gold Star' },
  { img: '/trophy2.png', title: 'INRC Crimson Performance Monolith' },
  { img: '/trophy4.png', title: 'Embaixadores Do Rei Victory Shield' },
];

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(squares: (string | null)[]) {
  for (const [a, b, c] of WIN_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return squares[a];
  }
  if (squares.every((s) => s !== null)) return 'draw';
  return null;
}

interface Props {
  onWin: (trophyImg: string, trophyTitle: string) => void;
}

export function TicTacToeGame({ onWin }: Props) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const handleCellClick = (index: number) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const nextBoard = [...board];
    nextBoard[index] = 'X';
    setBoard(nextBoard);

    const winResult = checkWinner(nextBoard);
    if (winResult) {
      setWinner(winResult);
      if (winResult === 'X') {
        const t = TROPHIES[Math.floor(Math.random() * TROPHIES.length)];
        onWin(t.img, t.title);
      }
      return;
    }

    setIsPlayerTurn(false);

    setTimeout(() => {
      const emptyIndices = nextBoard.reduce<number[]>((acc, cell, i) => (cell === null ? [...acc, i] : acc), []);
      if (emptyIndices.length > 0) {
        const aiMove = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        nextBoard[aiMove] = 'O';
        setBoard([...nextBoard]);

        const aiWinResult = checkWinner(nextBoard);
        if (aiWinResult) {
          setWinner(aiWinResult);
          if (aiWinResult === 'X') {
            const t = TROPHIES[Math.floor(Math.random() * TROPHIES.length)];
            onWin(t.img, t.title);
          }
        }
      }
      setIsPlayerTurn(true);
    }, 500);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: TIC-TAC-TOE (YOU: X | STUDIO: O)
      </div>

      <div className="grid grid-cols-3 gap-3 w-full aspect-square max-w-[280px]">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className="flex items-center justify-center border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] transition-all text-2xl font-bold rounded-lg"
            style={{ fontFamily: FONT_DISPLAY, color: cell === 'X' ? C.gold : cell === 'O' ? C.white : 'transparent' }}
          >
            {cell}
          </button>
        ))}
      </div>

      {winner && (
        <div className="text-center">
          <div
            className="text-xl font-bold"
            style={{ fontFamily: FONT_DISPLAY, color: winner === 'X' ? C.gold : winner === 'O' ? '#e57373' : C.white }}
          >
            {winner === 'X' ? '🏆 VICTORY! YOU WON THE TROPHY!' : winner === 'O' ? 'STUDIO TOOK THE PODIUM' : 'TIED MATCH'}
          </div>
          <button
            onClick={resetGame}
            className="mt-3 inline-flex items-center gap-2 text-xs hover:text-white transition-colors"
            style={{ fontFamily: FONT_MONO, color: C.grey }}
          >
            <RotateCcw size={14} /> PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  );
}
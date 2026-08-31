import { useState, useEffect } from 'react';
import { RotateCcw, User, Cpu } from 'lucide-react';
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
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) return { winner: squares[a], line: [a, b, c] };
  }
  if (squares.every((s) => s !== null)) return { winner: 'draw', line: null };
  return { winner: null, line: null };
}

// Sound helper
const playSound = (type: 'win' | 'lose' | 'draw' | 'move' | 'warn') => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const playNote = (freq: number, dur: number, type_: OscillatorType = 'sine', gain = 0.1, delay = 0) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type_;
      o.frequency.value = freq;
      g.gain.setValueAtTime(gain, ctx.currentTime + delay);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(ctx.currentTime + delay);
      o.stop(ctx.currentTime + delay + dur);
    };

    if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playNote(f, 0.3, 'triangle', 0.18, i * 0.12));
    } else if (type === 'lose') {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(300, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.5);
    } else if (type === 'draw') {
      playNote(440, 0.3);
    } else if (type === 'move') {
      playNote(600, 0.08, 'square', 0.06);
    } else if (type === 'warn') {
      playNote(880, 0.12, 'sine', 0.12);
      playNote(1100, 0.12, 'sine', 0.1, 0.14);
    }
  } catch {}
};

// ── MEDIUM difficulty AI ──
// Strategy: Prioritize winning move → block player win → strategic move → random
function getMediumMove(board: (string | null)[]): number {
  const emptyIndices = board.reduce<number[]>((acc, cell, i) => (cell === null ? [...acc, i] : acc), []);

  // 1. Take winning move if available
  for (const i of emptyIndices) {
    const test = [...board];
    test[i] = 'O';
    if (checkWinner(test).winner === 'O') return i;
  }

  // 2. Block player's winning move
  for (const i of emptyIndices) {
    const test = [...board];
    test[i] = 'X';
    if (checkWinner(test).winner === 'X') return i;
  }

  // 3. 40% chance to play optimally (center/corner), 60% random for medium feel
  if (Math.random() < 0.55) {
    // Prefer center
    if (emptyIndices.includes(4)) return 4;
    // Then corners
    const corners = [0, 2, 6, 8].filter((c) => emptyIndices.includes(c));
    if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];
  }

  // 4. Random
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}

// Check if player is one move away from winning
function isPlayerOneMoveAway(board: (string | null)[]): boolean {
  const emptyIndices = board.reduce<number[]>((acc, cell, i) => (cell === null ? [...acc, i] : acc), []);
  for (const i of emptyIndices) {
    const test = [...board];
    test[i] = 'X';
    if (checkWinner(test).winner === 'X') return true;
  }
  return false;
}

// Check if AI is one move away from winning (threat)
function isAiOneMoveAway(board: (string | null)[]): boolean {
  const emptyIndices = board.reduce<number[]>((acc, cell, i) => (cell === null ? [...acc, i] : acc), []);
  for (const i of emptyIndices) {
    const test = [...board];
    test[i] = 'O';
    if (checkWinner(test).winner === 'O') return true;
  }
  return false;
}

interface Props {
  onWin: (trophyImg: string, trophyTitle: string) => void;
  onLoss?: (message?: string) => void;
  onReset?: () => void;
  onLiveStatus?: (status: string) => void;
}

export function TicTacToeGame({ onWin, onLoss, onReset, onLiveStatus }: Props) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);
  const [winLine, setWinLine] = useState<number[] | null>(null);
  const [aiThinking, setAiThinking] = useState(false);
  const [firstPlayer, setFirstPlayer] = useState<'player' | 'ai' | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  useEffect(() => {
    onReset?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live status detection
  useEffect(() => {
    if (!gameStarted || winner) {
      onLiveStatus?.('');
      return;
    }

    if (isPlayerOneMoveAway(board) && isPlayerTurn) {
      onLiveStatus?.('YOU\'RE ONE MOVE AWAY FROM VICTORY!');
      playSound('warn');
    } else if (isAiOneMoveAway(board) && isPlayerTurn) {
      onLiveStatus?.('WATCH OUT — STUDIO IS ABOUT TO WIN!');
      playSound('warn');
    } else {
      onLiveStatus?.('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, isPlayerTurn, winner, gameStarted]);

  const startGame = (whoStarts: 'player' | 'ai') => {
    setFirstPlayer(whoStarts);
    setGameStarted(true);
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinLine(null);
    setIsPlayerTurn(whoStarts === 'player');

    // If AI goes first
    if (whoStarts === 'ai') {
      setAiThinking(true);
      setTimeout(() => {
        const emptyBoard = Array(9).fill(null);
        // Opening move — prefer corner or center randomly
        const openingMoves = [0, 2, 4, 6, 8];
        const move = openingMoves[Math.floor(Math.random() * openingMoves.length)];
        emptyBoard[move] = 'O';
        setBoard(emptyBoard);
        playSound('move');
        setIsPlayerTurn(true);
        setAiThinking(false);
      }, 700);
    }
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || !isPlayerTurn || aiThinking) return;
    playSound('move');

    const nextBoard = [...board];
    nextBoard[index] = 'X';
    setBoard(nextBoard);

    const result = checkWinner(nextBoard);
    if (result.winner) {
      setWinner(result.winner);
      setWinLine(result.line);
      if (result.winner === 'X') {
        playSound('win');
        const t = TROPHIES[Math.floor(Math.random() * TROPHIES.length)];
        onWin(t.img, t.title);
      } else if (result.winner === 'draw') {
        playSound('draw');
        onLoss?.('A tied match — no trophy this round.');
      }
      return;
    }

    setIsPlayerTurn(false);
    setAiThinking(true);

    setTimeout(() => {
      const boardCopy = [...nextBoard];
      const aiMove = getMediumMove(boardCopy);
      nextBoard[aiMove] = 'O';
      setBoard([...nextBoard]);
      playSound('move');

      const aiResult = checkWinner(nextBoard);
      if (aiResult.winner) {
        setWinner(aiResult.winner);
        setWinLine(aiResult.line);
        if (aiResult.winner === 'O') {
          playSound('lose');
          onLoss?.('The Studio claimed the podium this round.');
        } else if (aiResult.winner === 'draw') {
          playSound('draw');
          onLoss?.('A tied match — no trophy this round.');
        }
      }
      setIsPlayerTurn(true);
      setAiThinking(false);
    }, 500);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinLine(null);
    setIsPlayerTurn(true);
    setAiThinking(false);
    setGameStarted(false);
    setFirstPlayer(null);
    onReset?.();
  };

  // ── FIRST-MOVE SELECTOR ──
  if (!gameStarted) {
    return (
      <div className="flex flex-col items-center gap-6 w-full max-w-md">
        <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
          MODE: TIC-TAC-TOE — MEDIUM
        </div>

        <div className="text-center">
          <h3 className="text-lg font-bold text-white" style={{ fontFamily: FONT_DISPLAY }}>
            WHO GOES FIRST?
          </h3>
          <p className="mt-2 text-xs text-[#8C8C87]" style={{ fontFamily: FONT_MONO, letterSpacing: '0.14em' }}>
            CHOOSE YOUR OPENING ADVANTAGE
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full">
          <button
            onClick={() => startGame('player')}
            className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-yellow-500/50 hover:scale-105 active:scale-95 transition-all rounded-xl group"
          >
            <User size={22} className="text-yellow-500" />
            <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white, letterSpacing: '0.14em' }}>
              I GO FIRST
            </span>
            <span className="text-[9px] text-[#8C8C87]" style={{ fontFamily: FONT_MONO }}>
              PLAY AS X
            </span>
          </button>

          <button
            onClick={() => startGame('ai')}
            className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-red-400/50 hover:scale-105 active:scale-95 transition-all rounded-xl group"
          >
            <Cpu size={22} className="text-red-400" />
            <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white, letterSpacing: '0.14em' }}>
              AI GOES FIRST
            </span>
            <span className="text-[9px] text-[#8C8C87]" style={{ fontFamily: FONT_MONO }}>
              CHALLENGE MODE
            </span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-md">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: TIC-TAC-TOE (YOU: X | STUDIO: O)
      </div>

      <div className="flex items-center gap-2 text-xs" style={{ fontFamily: FONT_MONO, color: C.grey }}>
        <span
          className={`w-2 h-2 rounded-full ${
            isPlayerTurn && !winner ? 'bg-yellow-500 animate-pulse' : aiThinking ? 'bg-red-400 animate-pulse' : 'bg-gray-600'
          }`}
        />
        {aiThinking ? 'STUDIO IS THINKING…' : winner ? 'MATCH ENDED' : isPlayerTurn ? 'YOUR TURN' : 'STUDIO TURN'}
      </div>

      <div className="grid grid-cols-3 gap-3 w-full aspect-square max-w-[280px]">
        {board.map((cell, idx) => {
          const isWinCell = winLine?.includes(idx);
          return (
            <button
              key={idx}
              onClick={() => handleCellClick(idx)}
              disabled={!!cell || !!winner || !isPlayerTurn || aiThinking}
              className={`flex items-center justify-center border transition-all text-3xl font-bold rounded-lg disabled:cursor-not-allowed ${
                isWinCell
                  ? 'border-yellow-500 bg-yellow-500/10 animate-pulse'
                  : 'border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#555] active:scale-95'
              }`}
              style={{
                fontFamily: FONT_DISPLAY,
                color: cell === 'X' ? C.gold : cell === 'O' ? '#e57373' : 'transparent',
              }}
            >
              {cell || '·'}
            </button>
          );
        })}
      </div>

      {winner && (
        <div className="text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div
            className="text-xl font-bold"
            style={{
              fontFamily: FONT_DISPLAY,
              color: winner === 'X' ? C.gold : winner === 'O' ? '#e57373' : C.white,
            }}
          >
            {winner === 'X'
              ? '🏆 VICTORY! TROPHY UNLOCKED!'
              : winner === 'O'
              ? '💔 STUDIO TAKES THE PODIUM'
              : '🤝 TIED MATCH'}
          </div>
          <button
            onClick={resetGame}
            className="mt-3 inline-flex items-center gap-2 text-xs hover:text-white transition-colors px-4 py-2 border border-[#2d2d29] rounded-lg hover:border-[#66665e]"
            style={{ fontFamily: FONT_MONO, color: C.grey }}
          >
            <RotateCcw size={14} /> PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  );
}
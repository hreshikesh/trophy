import React, { useState, useEffect, useRef } from 'react';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../../shared/constants';

type Choice = 'rock' | 'paper' | 'scissors';

const TROPHIES = [
  { img: '/trophy1.png', title: 'INRC Rally Gopuram Trophy' },
  { img: '/trophy3.png', title: 'The Apex Twisted Gold Star' },
  { img: '/trophy2.png', title: 'INRC Crimson Performance Monolith' },
  { img: '/trophy4.png', title: 'Embaixadores Do Rei Victory Shield' },
];

interface Props {
  onWin: (trophyImg: string, trophyTitle: string) => void;
  onLoss?: (message?: string) => void;
  onReset?: () => void;
  onLiveStatus?: (status: string) => void;
}

// SVGs
const RockSVG: React.FC<{ size?: number; color?: string }> = ({ size = 70, color = '#DAA520' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M16 34c0-8 4-14 12-14h6c8 0 14 6 14 14v8c0 6-4 12-14 12h-4c-8 0-14-4-14-12v-8z" fill={color} stroke="#000" strokeWidth="2" />
    <path d="M22 30h20M22 36h20M22 42h20" stroke="rgba(0,0,0,0.25)" strokeWidth="1.5" />
  </svg>
);

const PaperSVG: React.FC<{ size?: number; color?: string }> = ({ size = 70, color = '#F2F1EC' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M14 20c0-2 1-4 3-4h4v20h4V12c0-2 2-4 4-4s4 2 4 4v24h4V14c0-2 2-4 4-4s4 2 4 4v24h4V20c0-2 2-4 4-4s4 2 4 4v22c0 10-6 16-16 16h-8c-8 0-14-4-14-14V20z" fill={color} stroke="#000" strokeWidth="2" />
  </svg>
);

const ScissorsSVG: React.FC<{ size?: number; color?: string }> = ({ size = 70, color = '#8C8C87' }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
    <path d="M18 44c0-4 3-7 7-7h6l-8-14c-2-3 0-8 4-8s6 2 8 6l6 12 6-12c2-4 4-6 8-6s6 5 4 8l-8 14h6c4 0 7 3 7 7v4c0 6-4 10-10 10H28c-6 0-10-4-10-10v-4z" fill={color} stroke="#000" strokeWidth="2" />
    <circle cx="22" cy="20" r="4" fill={color} stroke="#000" strokeWidth="2" />
    <circle cx="42" cy="20" r="4" fill={color} stroke="#000" strokeWidth="2" />
  </svg>
);

const HAND_MAP: Record<Choice, React.FC<{ size?: number; color?: string }>> = {
  rock: RockSVG,
  paper: PaperSVG,
  scissors: ScissorsSVG,
};

const playSound = (type: 'win' | 'lose' | 'draw' | 'click') => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'triangle';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.12);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.3);
        o.connect(g); g.connect(ctx.destination);
        o.start(ctx.currentTime + i * 0.12); o.stop(ctx.currentTime + i * 0.12 + 0.3);
      });
    } else if (type === 'lose') {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(300, ctx.currentTime);
      o.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);
      g.gain.setValueAtTime(0.15, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.5);
    } else if (type === 'draw') {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = 440;
      g.gain.setValueAtTime(0.1, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.3);
    } else {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'square'; o.frequency.value = 800;
      g.gain.setValueAtTime(0.05, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime + 0.08);
    }
  } catch {}
};

interface GameRound { player: Choice; ai: Choice; result: 'win' | 'lose' | 'draw'; }

const GET_COUNTER = (move: Choice): Choice => {
  if (move === 'rock') return 'paper';
  if (move === 'paper') return 'scissors';
  return 'rock';
};

// Medium AI — less aggressive than the pattern-hunter
const mediumAIChoice = (rounds: GameRound[]): Choice => {
  const CHOICES: Choice[] = ['rock', 'paper', 'scissors'];
  if (rounds.length < 2) return CHOICES[Math.floor(Math.random() * 3)];

  // 55% pattern counter, 45% random for medium difficulty
  if (Math.random() < 0.55) {
    const recent = rounds.slice(-3);
    const counts: Record<Choice, number> = { rock: 0, paper: 0, scissors: 0 };
    recent.forEach((r) => counts[r.player]++);
    const predicted = (Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0]) as Choice;
    return GET_COUNTER(predicted);
  }
  return CHOICES[Math.floor(Math.random() * 3)];
};

const WIN_TARGET = 3;

export function RockPaperScissorsGame({ onWin, onLoss, onReset, onLiveStatus }: Props) {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [aiChoice, setAiChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'draw' | null>(null);
  const [playerScore, setPlayerScore] = useState(0);
  const [aiScore, setAiScore] = useState(0);
  const [aiThinking, setAiThinking] = useState(false);
  const historyRef = useRef<GameRound[]>([]);

  useEffect(() => { onReset?.(); }, []); // eslint-disable-line

  // Live status
  useEffect(() => {
    if (playerScore >= WIN_TARGET || aiScore >= WIN_TARGET) {
      onLiveStatus?.('');
      return;
    }
    if (playerScore === WIN_TARGET - 1) {
      onLiveStatus?.('ONE MORE WIN AND THE TROPHY IS YOURS!');
    } else if (aiScore === WIN_TARGET - 1) {
      onLiveStatus?.('DANGER — STUDIO NEEDS ONE MORE WIN!');
    } else {
      onLiveStatus?.('');
    }
    // eslint-disable-next-line
  }, [playerScore, aiScore]);

  const play = (choice: Choice) => {
    if (aiThinking || playerScore >= WIN_TARGET || aiScore >= WIN_TARGET) return;
    playSound('click');
    setAiThinking(true);
    setPlayerChoice(choice);
    setAiChoice(null);
    setResult(null);

    setTimeout(() => {
      const computerChoice = mediumAIChoice(historyRef.current);
      setAiChoice(computerChoice);

      let roundResult: 'win' | 'lose' | 'draw' = 'draw';
      if (choice === computerChoice) {
        roundResult = 'draw';
        setResult('draw');
        playSound('draw');
      } else if (
        (choice === 'rock' && computerChoice === 'scissors') ||
        (choice === 'paper' && computerChoice === 'rock') ||
        (choice === 'scissors' && computerChoice === 'paper')
      ) {
        roundResult = 'win';
        const newPlayerScore = playerScore + 1;
        setPlayerScore(newPlayerScore);
        setResult('win');
        if (newPlayerScore >= WIN_TARGET) {
          playSound('win');
          const t = TROPHIES[Math.floor(Math.random() * TROPHIES.length)];
          onWin(t.img, t.title);
        } else {
          playSound('click');
        }
      } else {
        roundResult = 'lose';
        const newAiScore = aiScore + 1;
        setAiScore(newAiScore);
        setResult('lose');
        if (newAiScore >= WIN_TARGET) {
          playSound('lose');
          onLoss?.('The Studio won the best-of-five. Better luck next round.');
        } else {
          playSound('click');
        }
      }

      historyRef.current.push({ player: choice, ai: computerChoice, result: roundResult });
      setAiThinking(false);
    }, 750);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setAiChoice(null);
    setResult(null);
    setPlayerScore(0);
    setAiScore(0);
    setAiThinking(false);
    historyRef.current = [];
    onReset?.();
  };

  const options: { key: Choice; label: string; color: string }[] = [
    { key: 'rock', label: 'STONE', color: '#DAA520' },
    { key: 'paper', label: 'PAPER', color: '#F2F1EC' },
    { key: 'scissors', label: 'SCISSORS', color: '#8C8C87' },
  ];

  const PlayerHand = playerChoice ? HAND_MAP[playerChoice] : null;
  const AiHand = aiChoice ? HAND_MAP[aiChoice] : null;
  const gameOver = playerScore >= WIN_TARGET || aiScore >= WIN_TARGET;

  return (
    <div className="flex flex-col items-center gap-5 w-full max-w-lg">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: ROCK — PAPER — SCISSORS (BEST OF {WIN_TARGET * 2 - 1})
      </div>

      {/* Score board */}
      <div className="flex items-center gap-6 text-lg font-bold" style={{ fontFamily: FONT_DISPLAY }}>
        <div className="flex flex-col items-center">
          <span className="text-[9px] tracking-[0.16em] text-[#8C8C87]" style={{ fontFamily: FONT_MONO }}>YOU</span>
          <span className="text-2xl text-yellow-500">{playerScore}</span>
        </div>
        <span className="text-[#3a3a37]">—</span>
        <div className="flex flex-col items-center">
          <span className="text-[9px] tracking-[0.16em] text-[#8C8C87]" style={{ fontFamily: FONT_MONO }}>STUDIO</span>
          <span className="text-2xl text-red-400">{aiScore}</span>
        </div>
      </div>

      <p className="text-center text-sm" style={{ fontFamily: FONT_BODY, color: C.grey, lineHeight: 1.6 }}>
        First to {WIN_TARGET} wins claims the trophy.
      </p>

      {/* Battle Arena */}
      <div className="flex justify-between items-center w-full gap-4 my-2 min-h-[120px] bg-[#0d0d0b] border border-[#22221f] rounded-xl p-4">
        <div className="flex-1 flex flex-col items-center gap-2">
          <div style={{ fontFamily: FONT_MONO, fontSize: '9px', color: C.grey, letterSpacing: '0.14em' }}>YOU</div>
          <div className="h-[80px] flex items-center justify-center">
            {PlayerHand ? <PlayerHand size={70} /> : <div style={{ fontFamily: FONT_MONO, fontSize: '10px', color: '#3a3a37' }}>WAITING…</div>}
          </div>
        </div>

        <div style={{ fontFamily: FONT_DISPLAY, fontSize: '22px', fontWeight: 900, color: C.gold }}>VS</div>

        <div className="flex-1 flex flex-col items-center gap-2">
          <div style={{ fontFamily: FONT_MONO, fontSize: '9px', color: C.grey, letterSpacing: '0.14em' }}>STUDIO AI</div>
          <div className="h-[80px] flex items-center justify-center">
            {aiThinking ? (
              <div className="flex gap-1">
                <span className="animate-bounce" style={{ color: C.gold }}>●</span>
                <span className="animate-bounce" style={{ animationDelay: '0.15s', color: C.gold }}>●</span>
                <span className="animate-bounce" style={{ animationDelay: '0.3s', color: C.gold }}>●</span>
              </div>
            ) : AiHand ? (
              <div style={{ transform: 'scaleX(-1)' }}><AiHand size={70} /></div>
            ) : (
              <div style={{ fontFamily: FONT_MONO, fontSize: '10px', color: '#3a3a37' }}>READY…</div>
            )}
          </div>
        </div>
      </div>

      {/* Choice Buttons */}
      {!gameOver && (
        <div className="flex justify-center gap-3 my-1">
          {options.map(({ key, label, color }) => {
            const Icon = HAND_MAP[key];
            return (
              <button
                key={key}
                onClick={() => play(key)}
                disabled={aiThinking}
                className="flex flex-col items-center gap-2 p-3 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#66665e] hover:scale-105 active:scale-95 transition-all rounded-xl min-w-[85px] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Icon size={34} color={color} />
                <span style={{ fontFamily: FONT_MONO, fontSize: '10px', color: C.white, letterSpacing: '0.10em' }}>{label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Round result */}
      {result && !aiThinking && !gameOver && (
        <div className="text-center text-sm" style={{ fontFamily: FONT_MONO, color: result === 'win' ? C.gold : result === 'lose' ? '#e57373' : C.grey }}>
          {result === 'win' ? 'ROUND WON!' : result === 'lose' ? 'ROUND LOST' : 'DRAW'}
        </div>
      )}

      {/* Game over */}
      {gameOver && (
        <div className="text-center animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="text-xl font-bold" style={{ fontFamily: FONT_DISPLAY, color: playerScore >= WIN_TARGET ? C.gold : '#e57373' }}>
            {playerScore >= WIN_TARGET ? '🏆 CHAMPION! TROPHY UNLOCKED' : '💔 STUDIO TAKES THE MATCH'}
          </div>
          <button
            onClick={resetGame}
            className="mt-3 text-xs hover:text-white transition-colors px-4 py-2 border border-[#2d2d29] rounded-lg hover:border-[#66665e]"
            style={{ fontFamily: FONT_MONO, color: C.grey }}
          >
            REMATCH
          </button>
        </div>
      )}
    </div>
  );
}
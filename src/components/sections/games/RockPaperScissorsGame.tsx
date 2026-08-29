import { useState } from 'react';
import { Hand, Scissors, Square } from 'lucide-react';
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
}

export function RockPaperScissorsGame({ onWin }: Props) {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [aiChoice, setAiChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'draw' | null>(null);
  const [score, setScore] = useState(0);

  const play = (choice: Choice) => {
    const choices: Choice[] = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setAiChoice(computerChoice);

    if (choice === computerChoice) {
      setResult('draw');
    } else if (
      (choice === 'rock' && computerChoice === 'scissors') ||
      (choice === 'paper' && computerChoice === 'rock') ||
      (choice === 'scissors' && computerChoice === 'paper')
    ) {
      setResult('win');
      const newScore = score + 1;
      setScore(newScore);
      const unlocked = TROPHIES[(newScore - 1) % TROPHIES.length];
      onWin(unlocked.img, unlocked.title);
    } else {
      setResult('lose');
    }
  };

  const options: { key: Choice; icon: React.ReactNode; label: string; color: string }[] = [
    { key: 'rock', icon: <Square size={28} />, label: 'STONE', color: C.gold },
    { key: 'paper', icon: <Hand size={28} />, label: 'PAPER', color: C.white },
    { key: 'scissors', icon: <Scissors size={28} />, label: 'SCISSORS', color: C.grey },
  ];

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: ROCK — PAPER — SCISSORS (VICTORY STREAK: {score})
      </div>

      <p className="text-center text-sm" style={{ fontFamily: FONT_BODY, color: C.grey, lineHeight: 1.6 }}>
        Outsmart the Studio AI to claim your championship trophy.
      </p>

      <div className="flex justify-center gap-4 my-2">
        {options.map(({ key, icon, label, color }) => (
          <button
            key={key}
            onClick={() => play(key)}
            className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#66665e] transition-all rounded-xl min-w-[90px]"
          >
            <span style={{ color }}>{icon}</span>
            <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white }}>{label}</span>
          </button>
        ))}
      </div>

      {result && (
        <div className="mt-2 text-center p-4 bg-[#141412] border border-[#292925] rounded-xl w-full">
          <div style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey }}>
            YOU CHOSE <span style={{ color: C.white }}>{playerChoice?.toUpperCase()}</span> | STUDIO CHOSE{' '}
            <span style={{ color: C.gold }}>{aiChoice?.toUpperCase()}</span>
          </div>
          <div
            className="mt-2 text-xl font-bold"
            style={{
              fontFamily: FONT_DISPLAY,
              color: result === 'win' ? C.gold : result === 'lose' ? '#e57373' : C.white,
            }}
          >
            {result === 'win' ? '🏆 YOU WIN THE MATCH!' : result === 'lose' ? 'STUDIO CLAIMS THE ROUND' : 'DRAW — TRY AGAIN'}
          </div>
        </div>
      )}
    </div>
  );
}
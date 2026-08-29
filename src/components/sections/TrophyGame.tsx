import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { SectionHeader } from '../shared/SectionHeader';
import { useInView } from '../shared/hooks';
import { RockPaperScissorsGame } from './games/RockPaperScissorsGame';
import { TicTacToeGame } from './games/TicTacToeGame';

export function TrophyGame() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const [gameMode, setGameMode] = useState<'tictactoe' | 'rps'>('tictactoe');
  const [unlockedTrophy, setUnlockedTrophy] = useState<{ img: string; title: string } | null>(null);

  const handleWin = (trophyImg: string, trophyTitle: string) => {
    setUnlockedTrophy({ img: trophyImg, title: trophyTitle });
  };

  return (
    <section id="game" ref={ref} className="relative w-full py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#0A0A09]">
      <ChapterMark index={7} total={8} label="THE PODIUM SHOWDOWN" className="top-8 right-6 md:right-12 lg:right-16" />
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          eyebrow="THINK YOU DESERVE ONE?"
          title="PLAY FOR THE TROPHY"
          align="center"
          inView={inView}
          maxWidth="max-w-3xl"
        />

        {/* Game Mode Switcher */}
        <div className="mt-10 flex justify-center gap-3">
          {[
            { key: 'tictactoe', label: 'TIC-TAC-TOE' },
            { key: 'rps', label: 'STONE — PAPER — SCISSORS' },
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => setGameMode(mode.key as 'tictactoe' | 'rps')}
              className={`px-5 py-2 rounded-full text-xs transition-all ${
                gameMode === mode.key
                  ? 'bg-[#F2F1EC] text-[#0A0A09] font-bold'
                  : 'border border-[#2d2d29] text-[#8C8C87] hover:text-white'
              }`}
              style={{ fontFamily: FONT_MONO }}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start max-w-5xl mx-auto">
          {/* Game panel */}
          <div className="flex flex-col items-center justify-center min-h-[400px] p-8 bg-[#0d0d0c] border border-[#1c1c1a] rounded-2xl">
            {gameMode === 'tictactoe' ? <TicTacToeGame onWin={handleWin} /> : <RockPaperScissorsGame onWin={handleWin} />}
          </div>

          {/* Trophy Reveal panel */}
          <div className="flex items-center justify-center min-h-[400px]">
            {unlockedTrophy ? (
              <div className="p-8 bg-[#111110] border border-[#CDA352]/40 rounded-2xl w-full flex flex-col items-center">
                <div className="flex items-center gap-2 text-xs text-[#CDA352]" style={{ fontFamily: FONT_MONO }}>
                  <Sparkles size={16} /> TROPHY UNLOCKED
                </div>
                <h3 className="mt-2 text-xl font-bold text-center" style={{ fontFamily: FONT_DISPLAY, color: C.white }}>
                  {unlockedTrophy.title}
                </h3>
                <div className="mt-6 relative w-full aspect-square max-w-[280px] bg-[#080807] border border-[#232320] flex items-center justify-center p-4 rounded-xl shadow-2xl">
                  <img
                    src={unlockedTrophy.img}
                    alt={unlockedTrophy.title}
                    className="max-h-full w-auto object-contain filter drop-shadow-[0_10px_25px_rgba(205,163,82,0.4)]"
                  />
                </div>
                <p className="mt-4 text-xs text-[#8C8C87] text-center" style={{ fontFamily: FONT_BODY }}>
                  Commissioned & crafted by Sangeeth Samuel Design.
                </p>
              </div>
            ) : (
              <div className="text-center opacity-60">
                <div className="w-full aspect-square max-w-[280px] mx-auto border border-dashed border-[#2d2d29] rounded-xl flex items-center justify-center">
                  <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey, letterSpacing: '0.16em' }}>
                    WIN TO REVEAL YOUR TROPHY
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
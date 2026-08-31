import { useState } from 'react';
import {  Trophy, Flame, Zap, Target } from 'lucide-react';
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
  const [lossState, setLossState] = useState<{ active: boolean; message?: string }>({ active: false });
  const [liveStatus, setLiveStatus] = useState<string>('');

  const handleWin = (trophyImg: string, trophyTitle: string) => {
    setLossState({ active: false });
    setUnlockedTrophy({ img: trophyImg, title: trophyTitle });
  };

  const handleLoss = (message?: string) => {
    setUnlockedTrophy(null);
    setLossState({ active: true, message });
  };

  const handleReset = () => {
    setUnlockedTrophy(null);
    setLossState({ active: false });
    setLiveStatus('');
  };

  const switchMode = (newMode: 'tictactoe' | 'rps') => {
    handleReset();
    setGameMode(newMode);
  };

  return (
    <section id="game" ref={ref} className="relative w-full py-6 md:py-4 px-6 md:px-12 lg:px-16 bg-[#0A0A09] overflow-hidden">
      {/* Subtle ambient glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#CDA352]/[0.03] blur-[100px] pointer-events-none" />

      <ChapterMark index={7} total={8} label="THE PODIUM SHOWDOWN" className="top-8 right-6 md:right-12 lg:right-16" />

      <div className="max-w-[1440px] mx-auto relative z-10">
        <SectionHeader
          eyebrow="THINK YOU DESERVE ONE?"
          title="PLAY FOR THE TROPHY"
          align="center"
          inView={inView}
          maxWidth="max-w-3xl"
        />

   
      

        {/* Game Mode Switcher */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {[
            { key: 'tictactoe', label: 'TIC-TAC-TOE', icon: <Target size={13} /> },
            { key: 'rps', label: 'STONE — PAPER — SCISSORS', icon: <Zap size={13} /> },
          ].map((mode) => (
            <button
              key={mode.key}
              onClick={() => switchMode(mode.key as 'tictactoe' | 'rps')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs transition-all duration-300 hover:scale-105 active:scale-95 ${
                gameMode === mode.key
                  ? 'bg-[#F2F1EC] text-[#0A0A09] font-bold shadow-lg shadow-white/10'
                  : 'border border-[#2d2d29] text-[#8C8C87] hover:text-white hover:border-[#66665e]'
              }`}
              style={{ fontFamily: FONT_MONO, letterSpacing: '0.14em' }}
            >
              {mode.icon}
              {mode.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-2 gap-8 lg:gap-14 items-start max-w-6xl mx-auto">
          {/* ── Game panel ── */}
          <div className="relative flex flex-col items-center justify-center min-h-[500px] p-6 sm:p-8 bg-gradient-to-b from-[#0f0f0d] to-[#0a0a09] border border-[#1c1c1a] rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            {/* Panel corner tags */}
            <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[9px] tracking-[0.18em]" style={{ fontFamily: FONT_MONO, color: '#3a3a37' }}>
              <span className="w-1 h-1 rounded-full bg-emerald-500" />
              ARENA_01
            </div>
            <div className="absolute top-3 right-3 text-[9px] tracking-[0.18em]" style={{ fontFamily: FONT_MONO, color: '#3a3a37' }}>
              DIFFICULTY: <span className="text-yellow-500">MEDIUM</span>
            </div>

            {gameMode === 'tictactoe' ? (
              <TicTacToeGame
                onWin={handleWin}
                onLoss={handleLoss}
                onReset={handleReset}
                onLiveStatus={setLiveStatus}
              />
            ) : (
              <RockPaperScissorsGame
                onWin={handleWin}
                onLoss={handleLoss}
                onReset={handleReset}
                onLiveStatus={setLiveStatus}
              />
            )}

            {/* Live status ticker below game */}
            {liveStatus && (
              <div className="mt-6 w-full flex items-center justify-center gap-2 text-xs animate-in fade-in slide-in-from-bottom-2 duration-500"
                style={{ fontFamily: FONT_MONO, letterSpacing: '0.14em' }}>
                <Flame size={12} className="text-orange-400 animate-pulse" />
                <span className="text-orange-300/90">{liveStatus}</span>
              </div>
            )}
          </div>

          {/* ── Trophy Reveal panel ── */}
          <div className="relative flex items-center justify-center min-h-[500px]">
            {/* WIN STATE */}
            {unlockedTrophy && (
              <div className="relative w-full p-6 sm:p-8 bg-gradient-to-b from-[#141210] to-[#0d0c0a] border border-[#CDA352]/40 rounded-2xl flex flex-col items-center shadow-[0_0_60px_-10px_rgba(205,163,82,0.15)] animate-in fade-in zoom-in-95 duration-700">
              

                {/* Unlock tag */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#CDA352]/30 bg-[#CDA352]/[0.06]">
                  <Trophy size={12} className="text-[#CDA352]" />
                  <span className="text-[10px] tracking-[0.2em] text-[#CDA352]" style={{ fontFamily: FONT_MONO }}>
                    TROPHY UNLOCKED
                  </span>
                </div>

                {/* Trophy title */}
                <h3
                  className="mt-4 text-xl md:text-2xl font-bold text-center leading-tight"
                  style={{ fontFamily: FONT_DISPLAY, color: C.white, letterSpacing: '-0.01em' }}
                >
                  {unlockedTrophy.title}
                </h3>

                {/* Trophy image with radial glow */}
                <div className="mt-6 relative w-full aspect-square max-w-[300px] flex items-center justify-center">
                  {/* Radial gold glow */}
                  <div className="absolute inset-0 rounded-full bg-[#CDA352]/10 blur-[40px]" />
                  
                  {/* Orbiting sparkles */}
                  {[0, 1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute w-1 h-1 rounded-full bg-[#CDA352] shadow-[0_0_10px_#CDA352]"
                      style={{
                        top: '50%',
                        left: '50%',
                        transform: `rotate(${i * 90}deg) translateY(-140px)`,
                        animation: `spin 6s linear infinite`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    />
                  ))}

                  <div className="relative w-full h-full bg-[#080807] border border-[#232320] flex items-center justify-center p-6 rounded-xl overflow-hidden">
                    {/* Shine sweep */}
                    <div className="absolute inset-0 opacity-40 bg-gradient-to-br from-[#CDA352]/10 via-transparent to-transparent" />
                    
                    <img
                      src={unlockedTrophy.img}
                      alt={unlockedTrophy.title}
                      className="max-h-full w-auto object-contain relative z-10 filter drop-shadow-[0_15px_35px_rgba(205,163,82,0.5)] animate-in fade-in zoom-in-90 duration-1000"
                    />
                  </div>
                </div>

                {/* Meta tags */}
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {['HANDCRAFTED', 'ONE-OF-ONE', 'CERTIFIED'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full border border-[#CDA352]/20 text-[9px] tracking-[0.18em]"
                      style={{ fontFamily: FONT_MONO, color: '#CDA352' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-xs text-[#8C8C87] text-center max-w-xs" style={{ fontFamily: FONT_BODY, lineHeight: 1.6 }}>
                  Commissioned & crafted by Sangeeth Samuel Design. A physical monument of victory.
                </p>
              </div>
            )}

            {/* LOSS STATE */}
            {lossState.active && !unlockedTrophy && (
              <div className="relative w-full p-8 bg-gradient-to-b from-[#141010] to-[#0d0a0a] border border-red-900/40 rounded-2xl flex flex-col items-center animate-in fade-in zoom-in-95 duration-700">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-red-500/30 bg-red-500/[0.06]">
                  <span className="text-[10px] tracking-[0.2em] text-red-400" style={{ fontFamily: FONT_MONO }}>
                    ROUND LOST
                  </span>
                </div>

                <div className="mt-6 relative w-full aspect-square max-w-[280px] mx-auto border-2 border-dashed border-red-900/40 rounded-xl flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-red-950/10" />
                  <div className="text-center px-6 relative z-10">
                    <div className="text-4xl mb-3">💔</div>
                    <div style={{ fontFamily: FONT_MONO, fontSize: '11px', color: '#8C8C87', letterSpacing: '0.16em' }}>
                      TROPHY LOCKED
                    </div>
                  </div>
                </div>

                <h3
                  className="mt-5 text-xl font-bold text-center"
                  style={{ fontFamily: FONT_DISPLAY, color: C.white }}
                >
                  Better Luck Next Time
                </h3>

                <p className="mt-2 text-xs text-[#8C8C87] text-center max-w-xs" style={{ fontFamily: FONT_BODY, lineHeight: 1.6 }}>
                  {lossState.message || 'The Studio AI claimed the podium this round. Reset the match and try again — every champion falls before rising.'}
                </p>
              </div>
            )}

            {/* IDLE STATE */}
            {!unlockedTrophy && !lossState.active && (
              <div className="text-center opacity-70 w-full">
                <div className="relative w-full aspect-square max-w-[300px] mx-auto border-2 border-dashed border-[#2d2d29] rounded-xl flex items-center justify-center overflow-hidden">
                  {/* Ambient pulse */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(205,163,82,0.03),transparent_70%)]" />

                  <div className="text-center px-6 relative z-10">
                    <Trophy size={40} className="mx-auto mb-4 text-[#3a3a37]" />
                    <div style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey, letterSpacing: '0.16em' }}>
                      WIN TO REVEAL YOUR TROPHY
                    </div>
                    <div className="mt-2 text-[9px] tracking-[0.2em] text-[#3a3a37]" style={{ fontFamily: FONT_MONO }}>
                      4 UNIQUE PIECES AVAILABLE
                    </div>
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg) translateY(-140px); }
          to { transform: rotate(360deg) translateY(-140px); }
        }
      `}</style>
    </section>
  );
}
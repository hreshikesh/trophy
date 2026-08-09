import React from 'react';
import { Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const SponsorsSection: React.FC = () => {
  const row1 = ['BMW M POWER', 'PORSCHE', 'DUCATI', 'LAMBORGHINI', 'PIONEER DJ', 'RED BULL'];
  const row2 = ['BOSE AUDIO', 'JBL PROFESSIONAL', 'MONSTER ENERGY', 'TOP GEAR', 'PIRELLI TYRES', 'MOTUL OILS'];

  return (
    <section className="relative bg-[#111111] text-white py-16 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center space-y-2">
        <div className="inline-flex items-center gap-2 font-mono text-xs text-[#0066FF] tracking-widest uppercase">
          <Sparkles className="w-4 h-4 text-[#E30613]" />
          <span>// POWERED BY GLOBAL LEGENDS</span>
        </div>
        <h2 className="font-bebas text-4xl sm:text-5xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
          OUR PARTNERS
        </h2>
      </div>

      {/* Row 1: Left Scrolling Marquee */}
      <div className="flex overflow-hidden whitespace-nowrap py-3 border-y border-white/10 bg-black/40">
        <div className="flex items-center gap-16 animate-marquee">
          {[...row1, ...row1, ...row1].map((brand, idx) => (
            <span
              key={idx}
              onClick={() => audioEngine.playClickSound()}
              className="font-orbitron font-extrabold text-xl sm:text-2xl text-neutral-500 hover:text-white hover:text-gradient-red transition-all cursor-pointer tracking-widest uppercase"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Row 2: Right Counter-Scrolling Marquee */}
      <div className="flex overflow-hidden whitespace-nowrap py-3 bg-black/60">
        <div className="flex items-center gap-16 animate-marquee-reverse">
          {[...row2, ...row2, ...row2].map((brand, idx) => (
            <span
              key={idx}
              onClick={() => audioEngine.playClickSound()}
              className="font-orbitron font-extrabold text-xl sm:text-2xl text-neutral-500 hover:text-white hover:text-gradient-blue transition-all cursor-pointer tracking-widest uppercase"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

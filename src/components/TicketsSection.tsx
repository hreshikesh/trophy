import React, { useEffect, useState } from 'react';
import { Ticket, Check, Star } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const TicketsSection: React.FC = () => {
  // Real-time countdown calculation
  const [timeLeft, setTimeLeft] = useState({ days: 45, hours: 12, mins: 34, secs: 21 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        return { ...prev, secs: 59, mins: prev.mins > 0 ? prev.mins - 1 : 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSelectTicket = (tier: string) => {
    audioEngine.playClickSound();
    alert(`Initializing ticket checkout for ${tier}. Welcome to FOSS 2025.`);
  };

  return (
    <section id="tickets-section" className="relative bg-[#0A0A0A] text-white py-24 px-6 border-t border-white/10 overflow-hidden">
      {/* Background Laser Arrays & Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-[radial-gradient(circle_at_center,_rgba(227,6,19,0.25)_0%,_transparent_70%)] pointer-events-none blur-3xl" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Section Header & Countdown Timer */}
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border border-white/15 bg-white/5 font-mono text-xs text-[#0066FF] tracking-widest uppercase">
            <Ticket className="w-4 h-4 text-[#E30613]" />
            <span>// SECURE YOUR SPOT AT FOSS 2025</span>
          </div>

          <h2 className="font-bebas text-5xl sm:text-7xl lg:text-8xl tracking-wide uppercase bg-gradient-to-r from-[#E30613] via-white to-[#0066FF] bg-clip-text text-transparent">
            CHOOSE YOUR EXPERIENCE
          </h2>

          {/* Countdown Display */}
          <div className="inline-flex items-center gap-4 sm:gap-6 backdrop-blur-md px-6 sm:px-8 py-4 rounded-2xl border border-white/15 bg-black/60 shadow-2xl font-mono text-xs">
            <span className="text-neutral-400 uppercase tracking-widest hidden sm:inline">EVENT STARTS IN:</span>
            <div className="flex items-center gap-3 font-orbitron font-extrabold text-lg sm:text-2xl text-white">
              <span className="text-[#E30613]">{timeLeft.days}D</span>
              <span className="text-neutral-600">:</span>
              <span className="text-white">{timeLeft.hours}H</span>
              <span className="text-neutral-600">:</span>
              <span className="text-[#0066FF]">{timeLeft.mins}M</span>
              <span className="text-neutral-600">:</span>
              <span className="text-purple-400">{timeLeft.secs}S</span>
            </div>
          </div>
        </div>

        {/* 3 Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-4">
          {/* Tier 1: GENERAL PASS */}
          <div
            onClick={() => audioEngine.playClickSound()}
            className="glass-panel p-8 rounded-3xl border border-white/15 flex flex-col justify-between space-y-8 hover:border-white transition-all duration-300 shadow-2xl"
          >
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="font-mono text-xs text-neutral-400 tracking-widest uppercase font-bold">
                  // STANDARD ENTRY
                </span>
                <h3 className="font-orbitron font-extrabold text-3xl text-white tracking-wide uppercase">
                  GENERAL PASS
                </h3>
              </div>

              <div className="flex items-baseline gap-2 pt-2 border-t border-white/10">
                <span className="font-bebas text-6xl text-white tracking-wider">₹4,999</span>
                <span className="font-mono text-xs text-neutral-500 uppercase">/ 3 DAYS</span>
              </div>

              <ul className="space-y-3 font-inter text-sm text-neutral-300">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>3-Day Festival Arena Access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Main Speed Stage Entry</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Food & Beverage Court Access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Supercar Showcase Viewing</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleSelectTicket('GENERAL PASS')}
              className="w-full py-4 rounded-xl border border-white/30 text-white font-orbitron font-bold text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-all"
            >
              SELECT PASS
            </button>
          </div>

          {/* Tier 2: VIP PASS (Featured Elevated Card) */}
          <div
            onClick={() => audioEngine.playClickSound()}
            className="relative glass-panel p-8 rounded-3xl border-2 border-[#E30613] flex flex-col justify-between space-y-8 shadow-[0_0_50px_rgba(227,6,19,0.4)] lg:-translate-y-4 bg-gradient-to-b from-[#E30613]/10 via-[#0A0A0A] to-[#0A0A0A]"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E30613] text-white font-orbitron font-extrabold text-[10px] uppercase tracking-widest shadow-[0_0_15px_#E30613] flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-white" />
              <span>MOST POPULAR</span>
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#E30613] tracking-widest uppercase font-bold">
                  // PREMIUM EXPERIENCE
                </span>
                <h3 className="font-orbitron font-extrabold text-3xl text-white tracking-wide uppercase">
                  VIP PASS
                </h3>
              </div>

              <div className="flex items-baseline gap-2 pt-2 border-t border-white/10">
                <span className="font-bebas text-6xl text-gradient-red tracking-wider">₹14,999</span>
                <span className="font-mono text-xs text-neutral-400 uppercase">/ 3 DAYS</span>
              </div>

              <ul className="space-y-3 font-inter text-sm text-neutral-200">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E30613]" />
                  <span className="font-bold">Everything in General Pass</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E30613]" />
                  <span>VIP Lounge & Private Bar Access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E30613]" />
                  <span>Meet & Greet with Select Artists</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E30613]" />
                  <span>Reserved VIP Parking Slot</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#E30613]" />
                  <span>Exclusive FOSS 2025 Merch Kit</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleSelectTicket('VIP PASS')}
              className="w-full py-4 rounded-xl bg-[#E30613] text-white font-orbitron font-bold text-xs uppercase tracking-wider shadow-[0_0_30px_#E30613] hover:scale-105 transition-all"
            >
              CLAIM VIP PASS
            </button>
          </div>

          {/* Tier 3: PADDOCK ELITE */}
          <div
            onClick={() => audioEngine.playClickSound()}
            className="glass-panel p-8 rounded-3xl border border-[#0066FF] flex flex-col justify-between space-y-8 hover:shadow-[0_0_40px_rgba(0,102,255,0.4)] transition-all duration-300"
          >
            <div className="space-y-6">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#0066FF] tracking-widest uppercase font-bold">
                  // ULTIMATE LUXURY
                </span>
                <h3 className="font-orbitron font-extrabold text-3xl text-white tracking-wide uppercase">
                  PADDOCK ELITE
                </h3>
              </div>

              <div className="flex items-baseline gap-2 pt-2 border-t border-white/10">
                <span className="font-bebas text-6xl text-gradient-blue tracking-wider">₹49,999</span>
                <span className="font-mono text-xs text-neutral-500 uppercase">/ ALL-INCLUSIVE</span>
              </div>

              <ul className="space-y-3 font-inter text-sm text-neutral-300">
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span className="font-bold">Everything in VIP Pass</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span>Full Backstage & Paddock Access</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span className="text-[#0066FF] font-bold">Drive a Supercar Track Experience</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span>Private DJ Booth Tour & Hospitality</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check className="w-4 h-4 text-[#0066FF]" />
                  <span>Luxury 5-Star Hotel Stay (2 Nights)</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleSelectTicket('PADDOCK ELITE')}
              className="w-full py-4 rounded-xl border border-[#0066FF] text-[#0066FF] font-orbitron font-bold text-xs uppercase tracking-wider hover:bg-[#0066FF] hover:text-white transition-all shadow-[0_0_20px_rgba(0,102,255,0.3)]"
            >
              SELECT PADDOCK ELITE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Volume2, Gauge, Activity, Compass, Flame } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

export const SpeedometerSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ST = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.2,
      onUpdate: (self) => {
        setScrollPercent(Math.round(self.progress * 100));
      },
    });

    return () => ST.kill();
  }, []);

  // Calculate speed (0 to 300 km/h) based on scroll percent
  const speed = Math.round((scrollPercent / 100) * 300);

  // Needle angle (-120deg at 0 km/h to +120deg at 300 km/h)
  const needleAngle = -120 + (scrollPercent / 100) * 240;

  // LED states (8 LEDs)
  const getLedColor = (index: number) => {
    const activeLeds = Math.floor((scrollPercent / 100) * 8);
    if (index >= activeLeds) return 'bg-white/10 border-white/10';

    if (index < 3) return 'bg-green-500 shadow-[0_0_12px_#22c55e] border-green-400';
    if (index < 6) return 'bg-yellow-400 shadow-[0_0_12px_#facc15] border-yellow-300';
    return 'bg-[#E30613] shadow-[0_0_15px_#E30613] border-red-500 animate-pulse';
  };

  const handleEngineRev = () => {
    audioEngine.triggerEngineRev();
  };

  return (
    <div
      ref={containerRef}
      id="speedometer-section"
      className="relative w-full h-[200vh] bg-[#0A0A0A] select-none overflow-hidden"
    >
      {/* Sticky viewport area */}
      <div className="sticky top-0 left-0 w-full h-screen flex flex-col justify-between p-6 md:p-12 overflow-hidden">
        {/* Dynamic Background Gradient shifting based on scroll */}
        <div
          className="absolute inset-0 transition-all duration-300 pointer-events-none opacity-40 blur-3xl"
          style={{
            background:
              scrollPercent > 75
                ? 'radial-gradient(circle at center, rgba(227,6,19,0.4) 0%, transparent 75%)'
                : scrollPercent > 40
                ? 'radial-gradient(circle at center, rgba(147,51,234,0.3) 0%, transparent 75%)'
                : 'radial-gradient(circle at center, rgba(0,102,255,0.3) 0%, transparent 75%)',
          }}
        />

        {/* Speed Grid Floor Perspective Lines */}
        <div className="absolute inset-0 opacity-15 pointer-events-none grain-overlay" />

        {/* TOP SECTION BAR */}
        <div className="relative z-20 flex items-center justify-between w-full max-w-7xl mx-auto pt-16">
          <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold">
            <Gauge className="w-4 h-4 text-[#E30613]" />
            <span>// PERFORMANCE METRICS & VELOCITY ENGINE</span>
          </div>

          <button
            onClick={handleEngineRev}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E30613]/20 border border-[#E30613] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#E30613] transition-all shadow-[0_0_20px_rgba(227,6,19,0.5)]"
          >
            <Volume2 className="w-4 h-4 text-white animate-bounce" />
            <span>🔊 REV SUPERCAR ENGINE</span>
          </button>
        </div>

        {/* CENTER MAIN INTERACTIVE SPEEDOMETER GAUGE */}
        <div className="relative z-20 my-auto flex flex-col items-center justify-center max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left Column: Heading & Stats */}
          <div className="space-y-6 text-left">
            <h2 className="font-orbitron font-black text-4xl sm:text-6xl text-white tracking-tight uppercase leading-none bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
              FEEL THE VELOCITY
            </h2>
            <p className="font-inter text-neutral-400 text-sm max-w-sm">
              Scroll down to accelerate through 300 KM/H of pure acoustic & kinetic adrenaline.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 font-mono text-xs pt-4">
              <div className="p-4 rounded-xl glass-panel border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">HORSEPOWER</span>
                <span className="font-orbitron font-bold text-2xl text-white">850 HP</span>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">TOP SPEED</span>
                <span className="font-orbitron font-bold text-2xl text-[#E30613]">350 KM/H</span>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">0-100 KM/H</span>
                <span className="font-orbitron font-bold text-2xl text-[#0066FF]">2.3 SEC</span>
              </div>

              <div className="p-4 rounded-xl glass-panel border border-white/10">
                <span className="text-neutral-500 uppercase block mb-1">DECIBELS</span>
                <span className="font-orbitron font-bold text-2xl text-purple-400">130 dB</span>
              </div>
            </div>
          </div>

          {/* Center Column: 3D-Styled Analog Speedometer Gauge */}
          <div className="relative flex flex-col items-center justify-center">
            {/* RPM LED Strip at Top */}
            <div className="flex items-center gap-2 mb-6 backdrop-blur-md px-6 py-2 rounded-full border border-white/15 bg-black/60 shadow-xl">
              {Array.from({ length: 8 }).map((_, idx) => (
                <span
                  key={idx}
                  className={`w-3.5 h-3.5 rounded-full border transition-all duration-200 ${getLedColor(idx)}`}
                />
              ))}
            </div>

            {/* Circular Gauge Frame */}
            <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full border-8 border-neutral-800 bg-[#0E0E12] shadow-[0_0_60px_rgba(0,0,0,0.95)] flex items-center justify-center p-4">
              {/* Outer Metallic Ring */}
              <div className="absolute inset-2 rounded-full border border-white/20 bg-gradient-to-br from-white/10 to-transparent" />

              {/* Ticks SVG Overlay */}
              <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 100 100">
                {Array.from({ length: 31 }).map((_, idx) => {
                  const angle = -120 + (idx / 30) * 240;
                  const isMajor = idx % 5 === 0;
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 50 + Math.cos(rad) * (isMajor ? 38 : 42);
                  const y1 = 50 + Math.sin(rad) * (isMajor ? 38 : 42);
                  const x2 = 50 + Math.cos(rad) * 46;
                  const y2 = 50 + Math.sin(rad) * 46;
                  return (
                    <line
                      key={idx}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isMajor ? (idx > 22 ? '#E30613' : '#FFFFFF') : '#666666'}
                      strokeWidth={isMajor ? 1.5 : 0.8}
                    />
                  );
                })}
              </svg>

              {/* Dial Numbers */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {[0, 60, 120, 180, 240, 300].map((num, idx) => {
                  const angle = -120 + (idx / 5) * 240;
                  const rad = (angle * Math.PI) / 180;
                  const x = 50 + Math.cos(rad) * 30;
                  const y = 50 + Math.sin(rad) * 30;
                  return (
                    <span
                      key={num}
                      className="absolute font-mono text-[10px] sm:text-xs text-neutral-300 font-bold -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                      {num}
                    </span>
                  );
                })}
              </div>

              {/* Center Hub */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neutral-700 to-black border-2 border-white/30 z-20 flex items-center justify-center shadow-2xl">
                <Flame className="w-6 h-6 text-[#E30613]" />
              </div>

              {/* Speedometer Red Needle */}
              <div
                className="absolute w-1 h-32 sm:h-40 bg-[#E30613] rounded-full origin-bottom z-10 transition-transform duration-100 ease-out shadow-[0_0_15px_#E30613]"
                style={{
                  transform: `rotate(${needleAngle}deg)`,
                  bottom: '50%',
                }}
              />

              {/* Digital Readout Box Below Needle */}
              <div className="absolute bottom-8 z-20 flex flex-col items-center bg-black/80 backdrop-blur-md px-6 py-2 rounded-xl border border-white/15 shadow-xl">
                <span className="font-mono text-3xl sm:text-4xl font-extrabold text-white tracking-widest text-gradient-red">
                  {speed}
                </span>
                <span className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest">
                  KM / H
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Throttle Telemetry & Live Controls */}
          <div className="space-y-6 text-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-black/60 border border-white/15 backdrop-blur-md font-mono text-xs text-white">
              <Activity className="w-4 h-4 text-[#E30613] animate-pulse" />
              <span>THROTTLE TELEMETRY</span>
            </div>

            <div className="p-6 rounded-2xl glass-panel border border-white/10 text-right space-y-4">
              <div>
                <span className="font-mono text-xs text-neutral-500 uppercase block">THROTTLE POSITION</span>
                <span className="font-orbitron font-black text-5xl text-[#E30613] tracking-widest">
                  {scrollPercent}%
                </span>
              </div>

              <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden p-[1px] border border-white/15">
                <div
                  className="h-full bg-gradient-to-r from-[#0066FF] via-yellow-400 to-[#E30613] rounded-full transition-all duration-150 shadow-[0_0_15px_#E30613]"
                  style={{ width: `${scrollPercent}%` }}
                />
              </div>

              <p className="font-mono text-[10px] text-neutral-400">
                SCROLL STATUS: {scrollPercent >= 100 ? '🔥 MAXIMUM VELOCITY ACHIEVED' : 'ACCELERATING...'}
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM ACCELERATION INDICATOR */}
        <div className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between font-mono text-xs text-neutral-500 pt-4 border-t border-white/10">
          <span className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#0066FF]" />
            ESTIMATED HORSEPOWER DISPLACEMENT: {Math.round((scrollPercent / 100) * 850)} HP
          </span>
          <span className="text-[#E30613] uppercase tracking-widest font-bold">
            [ S01 // SPEEDOMETER ENGINE ]
          </span>
        </div>
      </div>
    </div>
  );
};

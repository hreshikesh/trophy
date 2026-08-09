import React from 'react';
import { Shield, Zap, Cpu, Sparkles, Orbit, Compass, Activity, ArrowUpRight, Globe, Share2, Terminal } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const FeaturesOverview: React.FC = () => {
  const specs = [
    {
      icon: Zap,
      title: 'ZERO-GRAVITY KINETICS',
      desc: 'Advanced magnetic levitation architecture offering near-frictionless displacement across all axes.',
      stat: '0.001 G',
      label: 'Drag Coefficient',
      glow: 'hover:border-[#E30613]/50',
    },
    {
      icon: Cpu,
      title: 'QUANTUM NEURAL ENGINE',
      desc: 'Real-time adaptive vector calculations processing over 4.2 trillion spatial coordinates per second.',
      stat: '4.2 TFLOPS',
      label: 'Neural Throughput',
      glow: 'hover:border-[#0066FF]/50',
    },
    {
      icon: Shield,
      title: 'TITANIUM CARBON WEAVE',
      desc: 'Monocoque structure forged from aerospace grade carbon fiber composite with liquid titanium reinforcement.',
      stat: '1,450 MPa',
      label: 'Tensile Strength',
      glow: 'hover:border-purple-500/50',
    },
    {
      icon: Activity,
      title: 'ADAPTIVE THERMAL SYSTEM',
      desc: 'Vapor-chamber liquid cooling mesh distributing heat seamlessly under intense kinetic acceleration.',
      stat: '-35°C',
      label: 'Thermal Clearance',
      glow: 'hover:border-[#E30613]/50',
    },
  ];

  return (
    <section id="explore-section" className="relative z-30 bg-[#0A0A0A] text-white pt-24 pb-16 px-6 border-t border-white/10 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#E30613]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0066FF]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-24">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/10 pb-12">
          <div>
            <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase mb-3">
              <Sparkles className="w-4 h-4 text-[#E30613]" />
              <span>TECHNICAL ARCHITECTURE</span>
            </div>
            <h2 className="font-bebas text-5xl md:text-7xl tracking-wide uppercase text-gradient-silver">
              ENGINEERED FOR THE UNROUND
            </h2>
          </div>
          <p className="font-inter text-neutral-400 max-w-md text-sm md:text-base leading-relaxed">
            Every component is crafted with uncompromising precision, merging futuristic aesthetic design with raw kinetic energy.
          </p>
        </div>

        {/* 4 Core Spec Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, idx) => {
            const Icon = spec.icon;
            return (
              <div
                key={idx}
                onClick={() => audioEngine.playClickSound()}
                className={`glass-panel p-8 rounded-2xl border border-white/10 ${spec.glow} transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.8)] cursor-pointer group flex flex-col justify-between`}
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-white/30 transition-all">
                    <Icon className="w-6 h-6 text-[#E30613] group-hover:text-[#0066FF] transition-colors" />
                  </div>
                  <h3 className="font-orbitron font-bold text-lg text-white mb-2 tracking-wide">
                    {spec.title}
                  </h3>
                  <p className="font-inter text-neutral-400 text-xs leading-relaxed">
                    {spec.desc}
                  </p>
                </div>

                <div className="pt-8 border-t border-white/10 mt-6 flex flex-col">
                  <span className="font-bebas text-4xl text-white tracking-wider group-hover:text-[#E30613] transition-colors">
                    {spec.stat}
                  </span>
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
                    {spec.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Interactive Spotlight Banner */}
        <div className="relative rounded-3xl overflow-hidden glass-panel p-8 md:p-16 border border-white/15">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-red-900/20 to-transparent" />

          <div className="relative z-20 max-w-xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#E30613]/40 bg-[#E30613]/10 text-[#E30613] font-mono text-xs tracking-widest uppercase">
              <Orbit className="w-4 h-4 animate-spin" />
              <span>THE NEXT ERA OF KINETICS</span>
            </div>

            <h3 className="font-bebas text-4xl sm:text-6xl text-white tracking-tight uppercase leading-none">
              EXPERIENCE ZERO GRAVITY IN REAL TIME
            </h3>

            <p className="font-inter text-neutral-300 text-sm sm:text-base leading-relaxed">
              Step beyond conventional engineering. Our scroll-controlled interactive frame matrix delivers unmatched tactile responsiveness and cinematic immersion.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => audioEngine.playClickSound()}
                className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs font-bold tracking-widest uppercase hover:bg-neutral-200 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.4)]"
              >
                REQUEST DEMO
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => audioEngine.playClickSound()}
                className="px-6 py-3 rounded-full border border-white/20 text-white font-mono text-xs font-semibold tracking-widest uppercase hover:bg-white/10 transition-all"
              >
                DOCUMENTATION
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="pt-16 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs text-neutral-500">
          <div className="flex items-center gap-3">
            <Compass className="w-5 h-5 text-[#E30613]" />
            <span>© 2026 ANTIGRAVITY INC. ALL RIGHTS RESERVED.</span>
          </div>

          <div className="flex items-center gap-6 text-neutral-400">
            <a href="#" className="hover:text-white transition-colors" title="Global Network"><Globe className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors" title="Share Experience"><Share2 className="w-4 h-4" /></a>
            <a href="#" className="hover:text-white transition-colors" title="Developer Console"><Terminal className="w-4 h-4" /></a>
          </div>
        </footer>
      </div>
    </section>
  );
};

import React from 'react';
import { Flame, Globe, Share2, Terminal, ArrowUpRight } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const FooterSection: React.FC = () => {
  const scrollTo = (id: string) => {
    audioEngine.playClickSound();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0A0A] text-white pt-20 pb-12 px-6 border-t border-white/10 overflow-hidden">
      {/* Massive FOSS Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-orbitron font-black text-[220px] sm:text-[340px] text-white/[0.02] tracking-widest uppercase">
          FOSS
        </span>
      </div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* 4 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E30613] to-[#0066FF] p-[1px]">
                <div className="w-full h-full bg-[#0A0A0A] rounded-[11px] flex items-center justify-center">
                  <Flame className="w-5 h-5 text-[#E30613]" />
                </div>
              </div>
              <span className="font-orbitron font-extrabold text-2xl tracking-widest text-white">
                FOSS
              </span>
            </div>

            <p className="font-inter text-neutral-400 text-xs leading-relaxed">
              Where Horsepower Meets Basspower. India’s flagship fusion of automotive engineering and electronic music culture.
            </p>

            <div className="flex items-center gap-4 text-neutral-400 pt-2">
              <a href="#" onClick={() => audioEngine.playClickSound()} className="hover:text-[#E30613] transition-colors" title="Global Network"><Globe className="w-4 h-4" /></a>
              <a href="#" onClick={() => audioEngine.playClickSound()} className="hover:text-[#0066FF] transition-colors" title="Social Share"><Share2 className="w-4 h-4" /></a>
              <a href="#" onClick={() => audioEngine.playClickSound()} className="hover:text-white transition-colors" title="Developer Terminal"><Terminal className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4 font-mono text-xs">
            <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-widest text-[#E30613]">
              // EXPLORE FESTIVAL
            </h4>
            <ul className="space-y-2 text-neutral-400">
              {['HOME', 'ABOUT', 'LINEUP', 'SCHEDULE', 'GALLERY', 'TICKETS', 'VENUE'].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item.toLowerCase() === 'home' ? 'hero-pin-container' : `${item.toLowerCase()}-section`)}
                    className="hover:text-white transition-colors uppercase tracking-wider"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information */}
          <div className="space-y-4 font-mono text-xs">
            <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-widest text-[#0066FF]">
              // INFORMATION
            </h4>
            <ul className="space-y-2 text-neutral-400">
              <li><a href="#" className="hover:text-white transition-colors">FAQS & RULES</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PADDOCK REGULATIONS</a></li>
              <li><a href="#" className="hover:text-white transition-colors">REFUND & EXCHANGE POLICY</a></li>
              <li><a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a></li>
              <li><a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a></li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-4 font-mono text-xs">
            <h4 className="font-orbitron font-bold text-sm text-white uppercase tracking-widest text-[#E30613]">
              // GET IN TOUCH
            </h4>
            <div className="space-y-2 text-neutral-400">
              <p>EMAIL: <span className="text-white">hello@fossfestival.com</span></p>
              <p>PHONE: <span className="text-white">+91 98765 43210</span></p>
              <p>LOCATION: <span className="text-white">MAHALAKSHMI RACE COURSE, MUMBAI</span></p>
            </div>

            <button
              onClick={() => audioEngine.playClickSound()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/5 border border-white/15 text-white font-mono text-xs hover:border-[#E30613] transition-all"
            >
              <span>CONTACT SUPPORT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-neutral-500">
          <span>© 2026 FOSS — FESTIVAL OF SOUND & SPEED. ALL RIGHTS RESERVED.</span>
          <span className="text-neutral-400">DESIGNED WITH ⚡ FOR FOSS 2025</span>
        </div>
      </div>
    </footer>
  );
};

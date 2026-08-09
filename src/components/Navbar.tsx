import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Flame, Menu, X, Zap, Ticket } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDjActive, setIsDjActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDjToggle = () => {
    const playing = audioEngine.toggleDjBeats();
    setIsDjActive(playing);
    audioEngine.playClickSound();
  };

  const handleEngineRev = () => {
    audioEngine.triggerEngineRev();
  };

  const scrollToSection = (id: string) => {
    audioEngine.playClickSound();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { label: 'HOME', id: 'hero-pin-container' },
    { label: 'ABOUT', id: 'about-section' },
    { label: 'LINEUP', id: 'lineup-section' },
    { label: 'SCHEDULE', id: 'schedule-section' },
    { label: 'GALLERY', id: 'gallery-section' },
    { label: 'TICKETS', id: 'tickets-section' },
    { label: 'VENUE', id: 'venue-section' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'h-[64px] md:h-[70px] bg-[#0A0A0A]/90 backdrop-blur-xl border-b border-gradient-red-blue shadow-[0_10px_30px_rgba(0,0,0,0.9)]'
            : 'h-[80px] bg-gradient-to-b from-black/80 via-black/40 to-transparent'
        }`}
        style={{
          borderImage: 'linear-gradient(90deg, #E30613, #0066FF) 1',
        }}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
          {/* LEFT: FOSS Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero-pin-container');
            }}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#E30613] via-white to-[#0066FF] p-[1px] shadow-[0_0_20px_rgba(227,6,19,0.5)] group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#0A0A0A] rounded-[11px] flex items-center justify-center">
                <Flame className="w-5 h-5 text-[#E30613] group-hover:text-[#0066FF] transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-orbitron font-extrabold text-2xl tracking-widest text-white leading-none group-hover:drop-shadow-[0_0_10px_#FFFFFF] transition-all">
                FOSS
              </span>
              <span className="font-mono text-[8px] text-[#A0A0A0] tracking-[0.25em] uppercase">
                SOUND & SPEED
              </span>
            </div>
          </a>

          {/* CENTER: Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="font-inter text-xs font-semibold text-neutral-300 hover:text-white uppercase tracking-widest transition-colors relative py-1 group focus:outline-none"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#E30613] to-[#0066FF] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* RIGHT: DJ Sound + Engine Rev + GET TICKETS Button */}
          <div className="flex items-center gap-3">
            {/* DJ EDM Beats Toggle Button */}
            <button
              onClick={handleDjToggle}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-mono transition-all duration-300 ${
                isDjActive
                  ? 'bg-[#E30613]/25 border-[#E30613] text-white shadow-[0_0_20px_rgba(227,6,19,0.6)] animate-pulse'
                  : 'bg-white/5 border-white/10 text-neutral-400 hover:border-white/30 hover:text-white'
              }`}
              title={isDjActive ? 'Stop DJ EDM Beats' : 'Play DJ EDM Beats (128 BPM)'}
            >
              {isDjActive ? (
                <>
                  <Volume2 className="w-4 h-4 text-[#E30613] animate-spin" />
                  <span className="hidden sm:inline text-[10px] tracking-wider uppercase text-[#FF1F2E] font-bold">
                    DJ BEATS 128 BPM
                  </span>
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-full bg-[#E30613] animate-pulse" />
                    <span className="w-0.5 h-2/3 bg-white animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <span className="w-0.5 h-4/5 bg-[#0066FF] animate-pulse" style={{ animationDelay: '0.2s' }} />
                  </div>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden sm:inline text-[10px] tracking-wider uppercase">DJ BEATS</span>
                </>
              )}
            </button>

            {/* Engine Rev Sound Button */}
            <button
              onClick={handleEngineRev}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-neutral-300 hover:border-[#0066FF] hover:text-white text-xs font-mono transition-all duration-300 shadow-[0_0_15px_rgba(0,102,255,0.2)]"
              title="Trigger Supercar V10/V12 Engine Rev"
            >
              <Zap className="w-3.5 h-3.5 text-[#0066FF]" />
              <span className="text-[10px] tracking-wider uppercase">ENGINE REV</span>
            </button>

            {/* GET TICKETS CTA Button */}
            <button
              onClick={() => scrollToSection('tickets-section')}
              className="relative overflow-hidden h-[44px] md:h-[48px] px-5 md:px-6 rounded-lg bg-[#E30613] text-white font-orbitron font-bold text-xs uppercase tracking-wider shadow-[0_0_30px_rgba(227,6,19,0.7)] hover:shadow-[0_0_45px_rgba(255,31,46,0.9)] hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Ticket className="w-4 h-4" />
              <span>GET TICKETS</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => {
                audioEngine.playClickSound();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="lg:hidden p-2 text-white hover:text-[#E30613] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-24 lg:hidden">
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="font-bebas text-4xl text-left tracking-wider uppercase text-neutral-200 hover:text-white hover:text-gradient-red transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="space-y-4 pt-8 border-t border-white/10">
            <button
              onClick={handleEngineRev}
              className="w-full py-3 rounded-lg bg-white/5 border border-[#0066FF] text-[#0066FF] font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              REV ENGINE SOUND
            </button>

            <button
              onClick={() => scrollToSection('tickets-section')}
              className="w-full py-4 rounded-lg bg-[#E30613] text-white font-orbitron font-bold text-sm uppercase tracking-wider shadow-[0_0_30px_rgba(227,6,19,0.7)] flex items-center justify-center gap-2"
            >
              <Ticket className="w-5 h-5" />
              GET TICKETS NOW
            </button>
          </div>
        </div>
      )}
    </>
  );
};

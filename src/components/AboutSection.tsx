import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { audioEngine } from '../utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { number: '50+',    label: 'EXOTIC SUPERCARS',      color: '#E30613' },
  { number: '20+',    label: 'WORLD-CLASS DJS',        color: '#0066FF' },
  { number: '10K+',   label: 'PASSIONATE ATTENDEES',   color: '#E30613' },
  { number: '72 HRS', label: 'NON-STOP ENERGY',        color: '#0066FF' },
];

const PILLARS = [
  {
    tag: '01 / AUTOMOTIVE',
    title: 'SUPERCAR\nSHOWCASE',
    body: "Over 50 of the world's rarest hypercars and exotic supercars on full display - Lamborghini, Ferrari, Bugatti, Rimac and beyond. Experience aerodynamic precision and raw V10/V12 horsepower up close.",
    accent: '#E30613',
  },
  {
    tag: '02 / MUSIC',
    title: 'SONIC\nARCHITECTS',
    body: '20+ international DJ icons delivering electrifying sets through custom 500kW festival sound systems. Three mainstages, each designed to create a unique frequency experience unlike any other.',
    accent: '#0066FF',
  },
  {
    tag: '03 / EXPERIENCE',
    title: 'ADRENALINE\nUNLEASHED',
    body: 'Night drag races, laser light symphonies, exclusive paddock access, artist meet-and-greets, immersive automotive installations, and three unforgettable days of pure sensory overload.',
    accent: '#E30613',
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const pillarsRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headRef.current) {
        gsap.fromTo(headRef.current,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: headRef.current, start: 'top 80%' } }
        );
      }
      if (pillarsRef.current) {
        gsap.fromTo(Array.from(pillarsRef.current.children),
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15,
            scrollTrigger: { trigger: pillarsRef.current, start: 'top 75%' } }
        );
      }
      if (statsRef.current) {
        gsap.fromTo(Array.from(statsRef.current.children),
          { opacity: 0, scale: 0.85 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)', stagger: 0.1,
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about-section" className="relative bg-[#0A0A0A] text-white overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(227,6,19,0.07) 0%, transparent 70%)', transform: 'translateY(-30%)' }} />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(0,102,255,0.07) 0%, transparent 70%)', transform: 'translateY(30%)' }} />

      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, #E30613 30%, #0066FF 70%, transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-16 py-24 md:py-32">

        <div ref={headRef} className="mb-20 md:mb-28" style={{ opacity: 0 }}>
          <div className="flex items-center gap-3 mb-6">
            <span className="font-mono text-[10px] text-[#E30613] tracking-[0.3em] uppercase font-bold">// ABOUT THE FESTIVAL</span>
            <div className="flex-1 h-px bg-white/10 max-w-[200px]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
            <h2
              className="font-anton uppercase"
              style={{
                fontSize: 'clamp(60px, 9vw, 110px)',
                lineHeight: 0.88,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(180deg, #FFFFFF 0%, #888888 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              WHAT IS<br />FOSS?
            </h2>

            <div className="space-y-4">
              <p className="font-inter text-neutral-300 text-base md:text-lg leading-relaxed">
                <strong className="text-white font-semibold">FOSS (Festival of Sound &amp; Speed)</strong> is India's first-ever fusion festival combining the raw horsepower of automotive excellence with the electrifying energy of world-class electronic music.
              </p>
              <p className="font-inter text-neutral-500 text-sm md:text-base leading-relaxed">
                Born from the passion of supercar collectors and electronic music purists, FOSS is where two high-velocity cultures collide to create something truly legendary.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 font-mono text-[10px] tracking-widest text-neutral-400 uppercase">
                <span style={{ color: '#E30613' }}>MAHALAKSHMI RACE COURSE</span>
                <span style={{ color: '#0066FF' }}>NOV 15-17, 2025</span>
              </div>
            </div>
          </div>
        </div>

        <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-3 mb-20 md:mb-28">
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="relative group cursor-pointer p-8 md:p-10 border-t transition-all duration-500 hover:bg-white/[0.02]"
              style={{
                borderTopColor: 'rgba(255,255,255,0.08)',
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
              onClick={() => audioEngine.playClickSound()}
            >
              <div
                className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
                style={{ background: p.accent }}
              />
              <span className="font-mono text-[9px] tracking-[0.3em] uppercase mb-4 block" style={{ color: p.accent }}>
                {p.tag}
              </span>
              <h3
                className="font-anton uppercase mb-4"
                style={{
                  fontSize: 'clamp(32px, 3.5vw, 48px)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.01em',
                  color: 'white',
                  whiteSpace: 'pre-line',
                }}
              >
                {p.title}
              </h3>
              <p className="font-inter text-neutral-500 text-sm leading-relaxed group-hover:text-neutral-400 transition-colors">
                {p.body}
              </p>
              <div
                className="absolute bottom-6 right-6 font-anton text-3xl font-bold opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ color: p.accent }}
              >
                {String(i + 1).padStart(2, '0')}
              </div>
            </div>
          ))}
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.map((s, i) => (
            <div
              key={i}
              onClick={() => audioEngine.playClickSound()}
              className="group relative cursor-pointer p-6 md:p-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-[1.03]"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.07)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'radial-gradient(circle at center, ' + s.color + '10 0%, transparent 70%)' }}
              />
              <span
                className="font-anton tabular-nums block mb-2"
                style={{ fontSize: 'clamp(36px, 5vw, 64px)', color: s.color, lineHeight: 1, textShadow: '0 0 30px ' + s.color + '50' }}
              >
                {s.number}
              </span>
              <span className="font-mono text-[9px] md:text-[10px] text-neutral-500 tracking-[0.2em] uppercase">
                {s.label}
              </span>
              <div
                className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[2px] transition-all duration-500"
                style={{ background: s.color }}
              />
            </div>
          ))}
        </div>

      </div>

      <div className="w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)' }} />
    </section>
  );
};
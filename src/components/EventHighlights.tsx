import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Zap, Disc, Volume2, Flag, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

export const EventHighlights: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const cards = [
    {
      num: '01',
      title: 'SUPERCAR SHOWCASE',
      desc: 'Feast your eyes on the world’s most exclusive Bugattis, Koenigseggs, Ferraris, and custom hypercars.',
      icon: Flame,
      image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '02',
      title: 'SUPERBIKE EXHIBITION',
      desc: 'Two wheels. Infinite power. Ducati Panigale, BMW S1000RR, and custom turbocharged track bikes.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '03',
      title: 'LIVE DJ PERFORMANCES',
      desc: 'World-renowned headliners command 3 mainstages with pulse-pounding EDM, Techno, and House sets.',
      icon: Disc,
      image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '04',
      title: 'SOUND SYSTEM BATTLE',
      desc: 'Compete for the loudest, cleanest sound crown powered by custom 500kW subwoofers and line arrays.',
      icon: Volume2,
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '05',
      title: 'DRAG RACE NIGHT',
      desc: 'Head-to-head quarter-mile battles under neon stadium floods with live trackside telemetry.',
      icon: Flag,
      image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80',
    },
    {
      num: '06',
      title: 'LASER & LIGHT SHOW',
      desc: 'A visual symphony of high-power laser arrays synchronized to every kick drum and engine drop.',
      icon: Sparkles,
      image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80',
    },
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const scrollWidth = track.scrollWidth - window.innerWidth + 100;

    const ST = gsap.to(track, {
      x: -scrollWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 0.5,
        end: () => `+=${scrollWidth}`,
      },
    });

    return () => {
      if (ST.scrollTrigger) ST.scrollTrigger.kill();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#111111] text-white overflow-hidden py-16">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#0066FF] font-mono text-xs tracking-widest uppercase font-bold mb-2">
            <Sparkles className="w-4 h-4 text-[#E30613]" />
            <span>// WHAT'S HAPPENING AT FOSS</span>
          </div>
          <h2 className="font-bebas text-5xl sm:text-7xl tracking-wide uppercase bg-gradient-to-r from-white via-neutral-200 to-[#E30613] bg-clip-text text-transparent">
            SIX EXPERIENCES. ONE FESTIVAL.
          </h2>
        </div>
        <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
          SWIPE / SCROLL HORIZONTALLY →
        </span>
      </div>

      {/* Horizontal Cards Track */}
      <div ref={trackRef} className="flex gap-8 px-6 sm:px-12 w-max items-center">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.num}
              onClick={() => audioEngine.playClickSound()}
              className="relative w-[340px] sm:w-[420px] h-[540px] rounded-3xl overflow-hidden glass-panel border border-white/15 flex flex-col justify-between p-8 group cursor-pointer hover:border-[#E30613] transition-all duration-500 hover:-translate-y-3 shadow-2xl flex-shrink-0"
            >
              {/* Card Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover opacity-40 group-hover:scale-110 group-hover:opacity-60 transition-all duration-700 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent" />
              </div>

              {/* Card Header (Top) */}
              <div className="relative z-10 flex items-center justify-between w-full">
                <span className="font-orbitron font-extrabold text-3xl text-gradient-red">
                  {card.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-black/60 border border-white/20 backdrop-blur-md flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white group-hover:text-[#E30613] transition-colors" />
                </div>
              </div>

              {/* Card Content (Bottom) */}
              <div className="relative z-10 space-y-3">
                <h3 className="font-orbitron font-extrabold text-2xl text-white tracking-wide uppercase group-hover:text-[#0066FF] transition-colors">
                  {card.title}
                </h3>
                <p className="font-inter text-neutral-300 text-xs sm:text-sm leading-relaxed">
                  {card.desc}
                </p>
                <div className="pt-2 flex items-center gap-2 font-mono text-[10px] text-[#E30613] uppercase tracking-widest font-bold">
                  <span>EXPLORE EXPERIENCE</span>
                  <span>→</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ParticleCanvas } from './ParticleCanvas';
import { audioEngine } from '../utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

interface HeroSequenceProps {
  images: HTMLImageElement[];
}

function useCountdown(targetDate: Date) {
  const calc = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export const HeroSequence: React.FC<HeroSequenceProps> = ({ images }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const countdown = useCountdown(new Date('2025-11-15T00:00:00'));

  const renderFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      if (!canvas || !images?.length) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const frameImg = images[Math.min(images.length - 1, Math.max(0, index))];
      if (!frameImg?.complete || !frameImg.naturalWidth) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const dw = canvas.clientWidth;
      const dh = canvas.clientHeight;
      if (canvas.width !== dw * dpr || canvas.height !== dh * dpr) {
        canvas.width = dw * dpr;
        canvas.height = dh * dpr;
      }
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, dw, dh);
      const iw = frameImg.naturalWidth;
      const ih = frameImg.naturalHeight;
      const scale = Math.max(dw / iw, dh / ih);
      const rw = iw * scale;
      const rh = ih * scale;
      const ox = (dw - rw) / 2;
      const oy = (dh - rh) / 2;
      ctx.drawImage(frameImg, ox, oy, rw, rh);
      const vignette = ctx.createRadialGradient(dw / 2, dh / 2, dh * 0.25, dw / 2, dh / 2, dh * 0.85);
      vignette.addColorStop(0, 'rgba(10,10,10,0)');
      vignette.addColorStop(1, 'rgba(10,10,10,0.92)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, dw, dh);
      const bottomFade = ctx.createLinearGradient(0, dh * 0.5, 0, dh);
      bottomFade.addColorStop(0, 'rgba(10,10,10,0)');
      bottomFade.addColorStop(1, 'rgba(10,10,10,1)');
      ctx.fillStyle = bottomFade;
      ctx.fillRect(0, 0, dw, dh);
      ctx.restore();
    },
    [images]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !images?.length) return;
    renderFrame(0);
    const sequenceObj = { frame: 0 };
    const ST = ScrollTrigger.create({
      trigger: container,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.4,
      onUpdate: (self) => {
        const p = self.progress;
        setScrollProgress(p);
        setShowScrollHint(p < 0.04);
        const fi = Math.min(images.length - 1, Math.floor(p * images.length));
        sequenceObj.frame = fi;
        renderFrame(fi);
      },
    });
    const onResize = () => renderFrame(sequenceObj.frame);
    window.addEventListener('resize', onResize);
    return () => {
      ST.kill();
      window.removeEventListener('resize', onResize);
    };
  }, [images, renderFrame]);

  useEffect(() => {
    if (!titleRef.current) return;
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.4, ease: 'power3.out', delay: 0.2 }
    );
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div ref={containerRef} id="hero-pin-container" className="relative w-full h-[500vh] bg-[#0A0A0A]">
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">

        <ParticleCanvas />

        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" style={{ display: 'block' }} />

        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.8 }}>
          <defs>
            <filter id="laserGlow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <line x1="50%" y1="110%" x2="4%"  y2="15%" stroke="#E30613" strokeWidth="1.5" strokeOpacity="0.75" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="10%" y2="5%"  stroke="#E30613" strokeWidth="1"   strokeOpacity="0.55" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="20%" y2="2%"  stroke="#E30613" strokeWidth="0.8" strokeOpacity="0.40" />
          <line x1="50%" y1="110%" x2="33%" y2="0%"  stroke="#E30613" strokeWidth="0.6" strokeOpacity="0.30" />
          <line x1="50%" y1="110%" x2="0%"  y2="40%" stroke="#E30613" strokeWidth="1"   strokeOpacity="0.45" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="0%"  y2="65%" stroke="#8B0000" strokeWidth="0.8" strokeOpacity="0.30" />
          <line x1="50%" y1="110%" x2="96%" y2="15%" stroke="#0066FF" strokeWidth="1.5" strokeOpacity="0.75" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="90%" y2="5%"  stroke="#0066FF" strokeWidth="1"   strokeOpacity="0.55" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="80%" y2="2%"  stroke="#0066FF" strokeWidth="0.8" strokeOpacity="0.40" />
          <line x1="50%" y1="110%" x2="67%" y2="0%"  stroke="#0066FF" strokeWidth="0.6" strokeOpacity="0.30" />
          <line x1="50%" y1="110%" x2="100%" y2="40%" stroke="#0066FF" strokeWidth="1"  strokeOpacity="0.45" filter="url(#laserGlow)" />
          <line x1="50%" y1="110%" x2="100%" y2="65%" stroke="#003399" strokeWidth="0.8" strokeOpacity="0.30" />
        </svg>

        <div className="absolute inset-0 grain-overlay opacity-20 pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-[2px] z-50" style={{ background: 'linear-gradient(90deg, #E30613, #FF6B6B 30%, #ffffff 50%, #6BA3FF 70%, #0066FF)' }} />

        <div className="absolute inset-0 flex flex-col z-30">
          <div className="h-20 md:h-24 flex-shrink-0" />

          <div className="flex-shrink-0 flex justify-center mt-3">
            <span className="font-mono text-[10px] md:text-xs text-white/60 tracking-[0.22em] uppercase text-center px-4">
              OCTOBER 24-26, 2025 &nbsp;&middot;&nbsp; MAHALAKSHMI RACE COURSE, MUMBAI &nbsp;&middot;&nbsp; LUXURY &nbsp;&middot;&nbsp; INNOVATION &nbsp;&middot;&nbsp; ADRENALINE
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center px-4">
            <div className="text-center" ref={titleRef} style={{ opacity: 0 }}>
              <h1
                className="font-anton uppercase"
                style={{
                  fontSize: 'clamp(52px, 9.5vw, 130px)',
                  lineHeight: 0.9,
                  letterSpacing: '-0.01em',
                  background: 'linear-gradient(90deg, #E30613 0%, #FF6666 25%, #DDDDDD 50%, #6699FF 75%, #0066FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 35px rgba(227,6,19,0.35)) drop-shadow(0 0 70px rgba(0,102,255,0.25))',
                }}
              >
                FESTIVAL OF<br />SOUND &amp; SPEED
              </h1>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  id="hero-get-tickets-btn"
                  onClick={() => { audioEngine.playClickSound(); document.getElementById('tickets-section')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="group px-8 py-4 text-white font-mono text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105 flex items-center gap-2"
                  style={{
                    background: '#E30613',
                    clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
                    boxShadow: '0 0 30px rgba(227,6,19,0.5)',
                  }}
                >
                  GET TICKETS <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  id="hero-trailer-btn"
                  onClick={() => audioEngine.triggerEngineRev()}
                  className="px-8 py-4 text-white font-mono text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.4)',
                    backdropFilter: 'blur(12px)',
                    clipPath: 'polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))',
                  }}
                >
                  WATCH TRAILER
                </button>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 pb-6 md:pb-8 px-6 md:px-10 flex items-end justify-between gap-4">
            <div className="flex items-end gap-0.5 select-none">
              {[
                { val: pad(countdown.days),    label: 'DAYS',    color: '#E30613' },
                { val: pad(countdown.hours),   label: 'HOURS',   color: '#0066FF' },
                { val: pad(countdown.minutes), label: 'MINUTES', color: '#E30613' },
                { val: pad(countdown.seconds), label: 'SECONDS', color: '#0066FF' },
              ].map(({ val, label, color }, i) => (
                <React.Fragment key={label}>
                  {i > 0 && <span className="font-anton text-2xl md:text-3xl text-white/30 mb-5 mx-1">:</span>}
                  <div className="flex flex-col items-center min-w-[40px]">
                    <span className="font-anton tabular-nums" style={{ fontSize: 'clamp(24px, 3.5vw, 48px)', color, lineHeight: 1, textShadow: '0 0 20px ' + color + '60' }}>
                      {val}
                    </span>
                    <span className="font-mono text-[8px] md:text-[9px] text-white/35 tracking-widest mt-1 uppercase">{label}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>

            <div className={'flex flex-col items-center gap-1.5 transition-opacity duration-700 ' + (showScrollHint ? 'opacity-100' : 'opacity-0')}>
              <div className="flex flex-col items-center gap-1 animate-bounce">
                <ChevronDown className="w-5 h-5 text-white/50" />
                <ChevronDown className="w-5 h-5 text-white/25 -mt-3" />
              </div>
              <span className="font-mono text-[9px] text-white/50 tracking-[0.3em] uppercase">SCROLL TO IGNITE</span>
            </div>

            <div className="hidden sm:flex flex-col items-end gap-2">
              <span className="font-mono text-[9px] text-white/35 tracking-widest uppercase">SCROLL PROGRESS</span>
              <div className="w-24 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-100"
                  style={{ width: scrollProgress * 100 + '%', background: 'linear-gradient(90deg, #0066FF, #E30613)', boxShadow: '0 0 6px #E30613' }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
          <span className="font-mono text-[9px] text-white/25 tracking-[0.4em] uppercase" style={{ writingMode: 'vertical-rl' }}>
            EST. 2025
          </span>
        </div>

        <div className="absolute left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center">
          <div className="w-[2px] h-28 bg-white/8 rounded-full overflow-hidden relative">
            <div
              className="w-full rounded-full absolute top-0 transition-all duration-150"
              style={{ height: scrollProgress * 100 + '%', background: 'linear-gradient(to bottom, #E30613, #0066FF)' }}
            />
          </div>
        </div>

      </div>
    </div>
  );
};
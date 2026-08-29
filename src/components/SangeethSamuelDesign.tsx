import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  RotateCcw,
  Sparkles,
  Scissors,
  Hand,
  Square,
  Award,
} from 'lucide-react';

/**
 * ════════════════════════════════════════════════════════════════
 * SANGEETH SAMUEL DESIGN — LUXURY DIGITAL EXPERIENCE
 * ════════════════════════════════════════════════════════════════
 * "WE DESIGN WHAT VICTORY LOOKS LIKE."
 * 
 * COLOR PALETTE
 * Near Black (#0A0A09), Warm White (#F2F1EC), Soft Grey (#8C8C87),
 * Satin Metal (#C9C7BC), Champagne Gold (#D6D2C4), Border (#232320).
 * ════════════════════════════════════════════════════════════════
 */

const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,700;0,900;1,900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');`;

const C = {
  black: '#0A0A09',
  white: '#F2F1EC',
  grey: '#8C8C87',
  metal: '#C9C7BC',
  champagne: '#D6D2C4',
  line: '#232320',
  lineLight: '#DEDCD3',
  gold: '#CDA352',
};

const FONT_DISPLAY = "'Archivo', sans-serif";
const FONT_BODY = "'Inter', sans-serif";
const FONT_MONO = "'JetBrains Mono', monospace";

/* ────────────────────────────────────────────────────────────── */
/* Custom Hooks                                                   */
/* ────────────────────────────────────────────────────────────── */
function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const h = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return reduced;
}

function useInView(options = { threshold: 0.2 }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        obs.unobserve(el);
      }
    }, options);
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);
  return [ref, inView] as const;
}

function useIsDesktopPointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setFine(mq.matches);
    const h = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener('change', h);
    return () => mq.removeEventListener('change', h);
  }, []);
  return fine;
}

/* ────────────────────────────────────────────────────────────── */
/* Shared UI Components                                           */
/* ────────────────────────────────────────────────────────────── */
function ChapterMark({
  index,
  total = 8,
  label,
  dark = true,
  className = '',
}: {
  index: number;
  total?: number;
  label: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`absolute z-10 ${className}`}
      style={{
        fontFamily: FONT_MONO,
        fontSize: '10.5px',
        letterSpacing: '0.16em',
        color: dark ? '#6b6b67' : '#9a9a95',
      }}
    >
      {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')} — {label}
    </div>
  );
}

function Eyebrow({ children, dark = true }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div
      style={{
        fontFamily: FONT_MONO,
        fontSize: '11px',
        letterSpacing: '0.18em',
        color: dark ? C.grey : '#6b6b67',
        textTransform: 'uppercase',
      }}
    >
      {children}
    </div>
  );
}

function MagneticButton({
  children,
  onClick,
  dark = true,
  className = '',
  style = {},
}: {
  children: React.ReactNode;
  onClick?: () => void;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const isDesktop = useIsDesktopPointer();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDesktop || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setPos({ x: x * 0.25, y: y * 0.35 });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      data-cursor="action"
      className={`group inline-flex items-center gap-3 ${className}`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.25s cubic-bezier(0.22,1,0.36,1)',
        fontFamily: FONT_MONO,
        fontSize: '11.5px',
        letterSpacing: '0.14em',
        color: dark ? C.white : C.black,
        border: `1px solid ${dark ? '#3a3a36' : '#c9c7bc'}`,
        borderRadius: '999px',
        padding: '16px 28px',
        background: 'transparent',
        cursor: 'pointer',
        ...style,
      }}
    >
      {children}
      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}

/* Custom Desktop Cursor */
function CustomCursor() {
  const isDesktop = useIsDesktopPointer();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDesktop) return;
    const move = (e: MouseEvent) => {
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const target = e.target as HTMLElement;
      const el = target?.closest && (target.closest('[data-cursor]') as HTMLElement);
      setLabel(el ? el.getAttribute('data-cursor') || '' : '');
    };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 z-[200] pointer-events-none"
      style={{
        transition: 'opacity 0.2s ease',
        opacity: visible ? 1 : 0,
        marginLeft: '-1px',
        marginTop: '-1px',
      }}
    >
      <div
        style={{
          transform: 'translate(-50%,-50%)',
          width: label ? '68px' : '7px',
          height: label ? '68px' : '7px',
          borderRadius: '999px',
          border: label ? `1px solid ${C.white}` : 'none',
          background: label ? 'rgba(10,10,9,0.45)' : C.white,
          backdropFilter: label ? 'blur(4px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'width 0.25s cubic-bezier(0.22,1,0.36,1), height 0.25s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: '9px',
              letterSpacing: '0.14em',
              color: C.white,
              textTransform: 'uppercase',
            }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Flat Trophy SVG Mark                                           */
/* ────────────────────────────────────────────────────────────── */
function TrophyMark({ className = '', opacity = 1 }: { className?: string; opacity?: number }) {
  return (
    <svg viewBox="0 0 400 620" className={className} style={{ opacity }}>
      <defs>
        <linearGradient id="markGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4a4a46" />
          <stop offset="50%" stopColor="#8c8c87" />
          <stop offset="100%" stopColor="#1c1c1a" />
        </linearGradient>
      </defs>
      <polygon points="120,600 280,600 260,570 140,570" fill="url(#markGrad)" />
      <polygon points="188,530 212,530 206,330 194,330" fill="url(#markGrad)" />
      <polygon points="200,20 300,240 235,330 165,330 100,240" fill="url(#markGrad)" />
    </svg>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Original Real Trophy Showcase (Hero visual using original image)*/
/* ────────────────────────────────────────────────────────────── */
function OriginalHeroTrophy({ tiltDeg = 0 }: { tiltDeg?: number }) {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-auto">
      {/* Studio Radial Glow */}
      <div
        className="absolute inset-0 rounded-full blur-[70px] pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(205,163,82,0.25) 0%, rgba(10,10,9,0) 70%)',
        }}
      />

      {/* Hero Trophy Container with Smooth Scroll Tilt & Floating Animation */}
      <div
        className="relative max-w-full max-h-full flex items-center justify-center p-6"
        style={{
          transform: `perspective(1000px) rotateX(${tiltDeg * 0.4}deg) rotateY(${-tiltDeg * 0.3}deg)`,
          transition: 'transform 0.2s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <img
          src="/trophy1.png"
          alt="Original Sangeeth Samuel Design Trophy - Rally of Coimbatore Gopuram"
          className="max-h-[75vh] w-auto object-contain filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] animate-float-slow"
        />
      </div>

      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(0.8deg); }
        }
        .animate-float-slow {
          animation: floatSlow 5.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Preloader                                                      */
/* ────────────────────────────────────────────────────────────── */
function Preloader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = 1600;
    let raf: number;
    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          setTimeout(onDone, 600);
        }, 200);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{
        background: C.black,
        opacity: exiting ? 0 : 1,
        transition: 'opacity 0.6s ease',
        pointerEvents: exiting ? 'none' : 'auto',
      }}
    >
      <div className="overflow-hidden text-center leading-[0.9]" style={{ fontFamily: FONT_DISPLAY, fontWeight: 900 }}>
        {['SANGEETH', 'SAMUEL', 'DESIGN'].map((w, i) => (
          <div
            key={w}
            className="text-[#F2F1EC]"
            style={{
              fontSize: 'clamp(1.8rem, 5.5vw, 3.2rem)',
              letterSpacing: '-0.02em',
              animation: `preloaderReveal 0.7s cubic-bezier(0.22,1,0.36,1) ${i * 0.1}s both`,
            }}
          >
            {w}
          </div>
        ))}
      </div>
      <div className="mt-10 flex items-center gap-4" style={{ fontFamily: FONT_MONO }}>
        <span className="text-[#8C8C87] text-[11px] tracking-[0.2em]">2026</span>
        <div className="w-[140px] h-[1px] bg-[#333331] relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full bg-[#F2F1EC]" style={{ width: `${progress}%`, transition: 'width 0.1s linear' }} />
        </div>
        <span className="text-[#8C8C87] text-[11px] tracking-[0.2em] w-8">{progress}%</span>
      </div>
      <style>{`@keyframes preloaderReveal { from { opacity:0; transform:translateY(18px);} to { opacity:1; transform:translateY(0);} }`}</style>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Navigation                                                     */
/* ────────────────────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: 'WORK', href: '#work' },
  { label: 'PROCESS', href: '#process' },
  { label: 'FOUNDER', href: '#founder' },
  { label: 'GAME', href: '#game' },
  { label: 'STUDIO', href: '#studio' },
  { label: 'CONTACT', href: '#contact' },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: y, behavior: 'smooth' });
}

function Navbar({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const textColor = '#F2F1EC';

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12"
        style={{
          paddingTop: '20px',
          paddingBottom: '20px',
          background: scrolled && !menuOpen ? 'rgba(10,10,9,0.88)' : 'transparent',
          backdropFilter: scrolled && !menuOpen ? 'blur(14px)' : 'none',
          borderBottom: scrolled && !menuOpen ? `1px solid ${C.line}` : '1px solid transparent',
          transition: 'background 0.4s ease, border-color 0.4s ease',
        }}
      >
        <div className="flex items-center justify-between max-w-[1600px] mx-auto">
          <button
            onClick={() => scrollToId('home')}
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              lineHeight: 1.02,
              color: textColor,
              fontSize: '13.5px',
              textAlign: 'left',
            }}
          >
            <div>SANGEETH</div>
            <div style={{ color: C.grey }}>SAMUEL DESIGN</div>
          </button>

          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((l) => (
              <button
                key={l.label}
                onClick={() => scrollToId(l.href.slice(1))}
                className="group relative"
                data-cursor="view"
                style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: textColor }}
              >
                {l.label}
                <span className="absolute left-0 -bottom-1 h-[1px] w-0 group-hover:w-full transition-all duration-300" style={{ background: textColor }} />
              </button>
            ))}
          </nav>

          <button
            className="md:hidden p-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
            style={{ color: textColor }}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <button
            className="hidden md:block p-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
            style={{ color: textColor }}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Overlay Menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col justify-center px-8 md:px-20"
        style={{
          background: C.black,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.5s ease',
        }}
      >
        <nav className="flex flex-col gap-3">
          {NAV_LINKS.map((l, i) => (
            <button
              key={l.label}
              onClick={() => {
                setMenuOpen(false);
                setTimeout(() => scrollToId(l.href.slice(1)), 350);
              }}
              className="text-left text-[#F2F1EC] hover:text-[#8C8C87] transition-colors"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                fontSize: 'clamp(2.4rem, 7vw, 4.8rem)',
                lineHeight: 1.05,
                transform: menuOpen ? 'translateY(0)' : 'translateY(24px)',
                opacity: menuOpen ? 1 : 0,
                transitionDelay: menuOpen ? `${i * 0.06 + 0.1}s` : '0s',
                transitionProperty: 'transform, opacity, color',
                transitionDuration: '0.5s',
              }}
            >
              {l.label}
            </button>
          ))}
        </nav>
        <div className="absolute bottom-10 left-8 md:left-20 flex gap-8" style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>
          <a href="https://www.instagram.com/the6t9th/" target="_blank" rel="noreferrer" className="hover:text-[#F2F1EC] transition-colors">INSTAGRAM</a>
          <a href="https://www.facebook.com/pages/category/Product-Service/6T9th-102211121649149/" target="_blank" rel="noreferrer" className="hover:text-[#F2F1EC] transition-colors">FACEBOOK</a>
        </div>
      </div>
    </>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 03 Hero Section                                                */
/* ────────────────────────────────────────────────────────────── */
function Hero() {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState(0);
  const [mounted, setMounted] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
    if (reducedMotion) return;
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        setTilt(Math.min(0.32, (y / vh) * 0.36));
        rafRef.current = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [reducedMotion]);

  const lines = ['WE DESIGN', 'WHAT VICTORY', 'LOOKS LIKE.'];

  return (
    <section id="home" className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between pt-28 pb-12 px-6 md:px-12" style={{ background: C.black }}>
      <div className="flex justify-between items-center w-full max-w-[1600px] mx-auto z-10" style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        <div>SANGEETH SAMUEL DESIGN</div>
        <div className="hidden sm:block">OBJECT DESIGN</div>
        <div>INDIA / GLOBAL</div>
      </div>

      {/* Hero Visual: Featuring the original real trophy image with smooth floating and perspective tilt */}
      <div
        className="absolute top-1/2 left-1/2 md:left-auto md:right-[6%]"
        style={{
          transform: 'translate(-50%, -50%)',
          width: 'min(84vw, 500px)',
          height: 'min(84vw, 500px)',
          opacity: mounted ? 1 : 0,
          transition: 'opacity 1.4s ease 0.3s',
        }}
      >
        <OriginalHeroTrophy tiltDeg={tilt * 40} />
      </div>

      <div className="relative z-10 flex flex-col justify-center max-w-[1600px] mx-auto w-full my-auto pointer-events-none">
        <h1
          className="max-w-4xl"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 0.94,
            fontSize: 'clamp(2.8rem, 8.8vw, 6.8rem)',
            color: C.white,
          }}
        >
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden">
              <span
                className="block"
                style={{
                  transform: mounted ? 'translateY(0)' : 'translateY(110%)',
                  transition: `transform 0.9s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.12}s`,
                }}
              >
                {line}
              </span>
            </span>
          ))}
        </h1>
        <div
          className="mt-8 flex flex-col gap-1"
          style={{
            fontFamily: FONT_BODY,
            fontSize: '16px',
            color: C.grey,
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.8s ease 0.7s',
          }}
        >
          <span>Bespoke trophies.</span>
          <span>Objects of achievement.</span>
        </div>
      </div>

      <div className="relative z-10 flex justify-between items-end w-full max-w-[1600px] mx-auto" style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        <div>01 / 08 — ARRIVAL</div>
        <div className="flex flex-col items-center gap-2">
          <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#5c5c58' }}>SCROLL</span>
          <div className="w-[1px] h-8 bg-[#333331] relative overflow-hidden">
            <div
              className="absolute left-0 top-0 w-full h-1/2 bg-[#8C8C87]"
              style={{ animation: reducedMotion ? 'none' : 'scrollLine 1.8s ease-in-out infinite' }}
            />
          </div>
        </div>
        <div className="hidden sm:block">EST. 2020</div>
      </div>
      <style>{`@keyframes scrollLine { 0% { transform: translateY(-100%);} 100% { transform: translateY(200%);} }`}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 04 Manifesto Section                                           */
/* ────────────────────────────────────────────────────────────── */
function Manifesto() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  return (
    <section ref={ref} className="relative w-full py-32 md:py-48 px-6 md:px-12" style={{ background: C.white }}>
      <div className="max-w-5xl mx-auto">
        <Eyebrow dark={false}>MANIFESTO</Eyebrow>
        <h2
          className="mt-6 max-w-4xl"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 1.0,
            fontSize: 'clamp(2.4rem, 6.6vw, 4.8rem)',
            color: C.black,
          }}
        >
          {'A TROPHY IS NOT AN OBJECT.'.split(' ').map((word, i) => (
            <span key={i} className="inline-block overflow-hidden mr-[0.28em]">
              <span
                className="inline-block"
                style={{
                  transform: inView ? 'translateY(0)' : 'translateY(100%)',
                  transition: `transform 0.8s cubic-bezier(0.22,1,0.36,1) ${0.1 + i * 0.06}s`,
                }}
              >
                {word}
              </span>
            </span>
          ))}
        </h2>
        <div
          className="mt-12 max-w-2xl grid gap-6 md:grid-cols-2 md:gap-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(16px)',
            transition: 'all 0.8s ease 0.5s',
          }}
        >
          <p style={{ fontFamily: FONT_BODY, fontSize: '18px', lineHeight: 1.6, color: C.black, fontWeight: 500 }}>
            Achievement deserves more than a generic symbol.
          </p>
          <p style={{ fontFamily: FONT_BODY, fontSize: '17px', lineHeight: 1.65, color: '#57564f' }}>
            It deserves an object crafted with meaning, character, material weight, and a story worth preserving for generations.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 05 Brands / Clients Section                                    */
/* ────────────────────────────────────────────────────────────── */
function Brands() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section id="brands" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.black }}>
      <ChapterMark index={3} total={8} label="THE COMMISSIONS" className="top-8 right-6 md:right-12" />
      <div className="max-w-5xl mx-auto text-center">
        <Eyebrow>BUILT FOR MOMENTS THAT MATTER</Eyebrow>
        <div
          className="mt-6"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 0.9,
            fontSize: 'clamp(4.2rem, 16vw, 10.5rem)',
            color: C.white,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 1s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          250+
        </div>
        <p
          className="mt-6 max-w-xl mx-auto"
          style={{
            fontFamily: FONT_BODY,
            fontSize: '16px',
            color: C.grey,
            lineHeight: 1.65,
            opacity: inView ? 1 : 0,
            transition: 'opacity 1s ease 0.4s',
          }}
        >
          High-profile motorsport events, sports championships, national rallies, and global brand events have trusted Sangeeth Samuel Design to create their signature moments of achievement.
        </p>

        {/* Verified Brand Partners Badge Grid */}
        <div className="mt-14 pt-10 border-t border-[#232320] grid grid-cols-2 sm:grid-cols-4 gap-8 items-center justify-center opacity-80">
          {['INRC RALLY', 'BLUEBAND SPORTS', 'FMSCI MOTORSPORT', 'CASC COIMBATORE'].map((brand) => (
            <div key={brand} style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.2em', color: C.grey }}>
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 06 Trophy Archive Section (Using User Provided Trophies)        */
/* ────────────────────────────────────────────────────────────── */
interface TrophyItem {
  id: string;
  index: number;
  title: string;
  client: string;
  category: string;
  year: string;
  image: string;
  materials: string;
  description: string;
}

const ARCHIVE_PROJECTS: TrophyItem[] = [
  {
    id: 'rally-coimbatore-2022',
    index: 1,
    title: 'Rally of Coimbatore Gopuram Trophy',
    client: 'CASC / FMSCI Indian National Rally Championship',
    category: 'Motorsport / Rally',
    year: '2022',
    image: '/trophy1.png',
    materials: 'Anodized Brass, Multi-Layered Acrylic, Solid Metal Base',
    description: 'Inspired by South Indian temple architecture (Gopuram), combining heritage silhouette with precision rally geometry for Round 1 winner of the Indian National Rally Championship.',
  },
  {
    id: 'inrc-red-pillar-2023',
    index: 2,
    title: 'INRC Crimson Performance Monolith',
    client: 'Blueband Sports / FMSCI INRC',
    category: 'Motorsport Championship',
    year: '2023',
    image: '/trophy2.png',
    materials: 'Matte Black Anodized Aluminium, Crimson Internal Illumination, Engraved Graphics',
    description: 'A striking architectural column featuring internal crimson illumination and high-density automotive graphics celebrating speed, endurance, and rally precision.',
  },
  {
    id: 'twisted-gold-star-2024',
    index: 3,
    title: 'The Apex Twisted Star Sculpture',
    client: 'Global Achievement Awards',
    category: 'Corporate & Excellence',
    year: '2024',
    image: '/trophy3.png',
    materials: 'Polished 24k Gold Electroplated Bronze, Nero Marquina Black Marble Base',
    description: 'A continuous ribbon of sculpted gold that twists 180 degrees into a five-pointed star symbolising ascension, fluid motion, and extraordinary leadership.',
  },
  {
    id: 'sports-mirror-gold-2024',
    index: 4,
    title: 'Embaixadores Do Rei Victory Shield',
    client: 'Embaixadores Do Rei Championship',
    category: 'Sports & Athletics',
    year: '2024',
    image: '/trophy4.png',
    materials: 'Mirror Gold Acrylic, High-Gloss Composite Base, Laser-Engraved Crest',
    description: 'Capturing the dynamic energy of victory with a gold mirror acrylic athletic silhouette soaring inside a circular emblem mounted on an obsidian pedestal.',
  },
];

function ArchiveModal({ project, onClose }: { project: TrophyItem | null; onClose: () => void }) {
  if (!project) return null;
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
      style={{ background: 'rgba(10,10,9,0.92)', backdropFilter: 'blur(16px)' }}
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#111110] border border-[#2d2d29] p-6 sm:p-10 overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#8C8C87] hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="bg-[#090908] p-6 flex items-center justify-center border border-[#232320]">
            <img
              src={project.image}
              alt={project.title}
              className="max-h-[420px] w-auto object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
            />
          </div>

          <div>
            <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
              {project.category.toUpperCase()} — {project.year}
            </div>
            <h3
              className="mt-3"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
                color: C.white,
                lineHeight: 1.05,
              }}
            >
              {project.title}
            </h3>
            <div className="mt-2 text-sm" style={{ fontFamily: FONT_MONO, color: C.gold }}>
              COMMISSIONED BY: {project.client}
            </div>

            <p className="mt-6 text-sm" style={{ fontFamily: FONT_BODY, color: C.grey, lineHeight: 1.7 }}>
              {project.description}
            </p>

            <div className="mt-6 pt-6 border-t border-[#232320]">
              <div style={{ fontFamily: FONT_MONO, fontSize: '10.5px', letterSpacing: '0.14em', color: C.grey }}>
                MATERIALS & FINISH
              </div>
              <div className="mt-2 text-sm text-[#F2F1EC]" style={{ fontFamily: FONT_BODY }}>
                {project.materials}
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton onClick={onClose} style={{ padding: '12px 24px' }}>
                CLOSE CASE STUDY
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TrophyArchive() {
  const [selectedProject, setSelectedProject] = useState<TrophyItem | null>(null);
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section id="work" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.black }}>
      <ChapterMark index={4} total={8} label="THE ARCHIVE" className="top-8 right-6 md:right-12" />
      <div className="max-w-6xl mx-auto">
        <Eyebrow>PORTFOLIO OF OBJECTS</Eyebrow>
        <h2
          className="mt-5"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 0.98,
            fontSize: 'clamp(2.2rem, 5.6vw, 4.2rem)',
            color: C.white,
          }}
        >
          THE TROPHY ARCHIVE
        </h2>
        <p className="mt-5 max-w-xl" style={{ fontFamily: FONT_BODY, fontSize: '16px', color: C.grey, lineHeight: 1.6 }}>
          Each commissioned trophy is a singular piece of industrial design, engineered to embody the exact emotion and prestige of victory.
        </p>

        {/* Featured Trophy Gallery */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ARCHIVE_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              data-cursor="view"
              className="group cursor-pointer bg-[#111110] border border-[#232320] hover:border-[#4a4a44] transition-all duration-400 p-6 flex flex-col justify-between"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(24px)',
                transition: `all 0.7s cubic-bezier(0.22,1,0.36,1) ${idx * 0.1}s`,
              }}
            >
              <div className="relative aspect-[3/4] w-full bg-[#090908] overflow-hidden flex items-center justify-center p-4 border border-[#1a1a18]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)]"
                />
                <div className="absolute top-3 left-3" style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey }}>
                  0{project.index}
                </div>
              </div>

              <div className="mt-6 flex flex-col flex-1 justify-between">
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: '10.5px', letterSpacing: '0.12em', color: C.grey }}>
                    {project.category.toUpperCase()} — {project.year}
                  </div>
                  <h3
                    className="mt-2 text-lg font-bold group-hover:text-white transition-colors"
                    style={{ fontFamily: FONT_DISPLAY, color: C.white, lineHeight: 1.15 }}
                  >
                    {project.title}
                  </h3>
                </div>

                <div className="mt-6 pt-4 border-t border-[#1c1c1a] flex items-center justify-between">
                  <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey }}>VIEW DETAILS</span>
                  <ArrowUpRight size={16} className="text-[#8C8C87] group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ArchiveModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 07 Process Section                                             */
/* ────────────────────────────────────────────────────────────── */
const PROCESS_STAGES = [
  { n: '01', title: 'DISCOVER', body: 'Deep alignment with the brand, event history, and emotional intent before sketching a single line.' },
  { n: '02', title: 'CONCEPT', body: 'Exploring architectural forms, geometric weight, and sculptural silhouettes that transcend traditional awards.' },
  { n: '03', title: 'ENGINEER', body: 'CAD modeling, structural stress distribution, and precision digital prototyping for material feasibility.' },
  { n: '04', title: 'MATERIAL', body: 'Curating raw aerospace brass, carbon composite, marble, and optically clear crystal glass.' },
  { n: '05', title: 'CRAFT', body: 'Hands-on CNC milling, hand-polishing, electroplating, and meticulous workshop assembly.' },
  { n: '06', title: 'DELIVER', body: 'Bespoke museum-grade flight cases and white-glove delivery for the crowning moment.' },
];

function Process() {
  const [ref, inView] = useInView({ threshold: 0.15 });
  const [active, setActive] = useState(0);

  return (
    <section id="process" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.white }}>
      <ChapterMark index={5} total={8} label="PROCESS" dark={false} className="top-8 right-6 md:right-12" />
      <div className="max-w-6xl mx-auto">
        <Eyebrow dark={false}>FROM IDEA TO ICON</Eyebrow>
        <h2
          className="mt-5 max-w-2xl"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 0.98,
            fontSize: 'clamp(2.2rem, 5.6vw, 4.2rem)',
            color: C.black,
          }}
        >
          OUR DESIGN METHODOLOGY
        </h2>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROCESS_STAGES.map((s, i) => (
            <div
              key={s.n}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className="cursor-pointer p-6 border transition-all duration-300"
              style={{
                borderColor: active === i ? C.black : '#dedcd3',
                background: active === i ? '#fcfbf8' : 'transparent',
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.6s ease ${i * 0.08}s`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: '13px', letterSpacing: '0.12em', color: active === i ? C.black : C.grey }}>
                {s.n}
              </div>
              <div
                className="mt-3 font-bold text-xl"
                style={{ fontFamily: FONT_DISPLAY, color: active === i ? C.black : '#75746e' }}
              >
                {s.title}
              </div>
              <div
                className="mt-3 h-[2px]"
                style={{ background: active === i ? C.black : '#dedcd3', width: active === i ? '48px' : '24px', transition: 'all 0.3s ease' }}
              />
              <p className="mt-4 text-sm" style={{ fontFamily: FONT_BODY, lineHeight: 1.65, color: active === i ? '#3a3a37' : '#75746e' }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 08 Founder Section                                             */
/* ────────────────────────────────────────────────────────────── */
function Founder() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section id="founder" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.black }}>
      <ChapterMark index={6} total={8} label="FOUNDER" className="top-8 right-6 md:right-12" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-14 md:gap-20 items-center">
        <div>
          <Eyebrow>THE MIND BEHIND THE OBJECT</Eyebrow>
          <h2
            className="mt-6"
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              fontSize: 'clamp(2.2rem, 6vw, 4.2rem)',
              color: C.white,
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s ease',
            }}
          >
            SANGEETH SAMUEL
          </h2>
          <div style={{ fontFamily: FONT_MONO, fontSize: '12px', letterSpacing: '0.16em', color: C.grey, marginTop: '10px' }}>
            FOUNDER & PRINCIPAL DESIGNER
          </div>

          <div
            className="mt-8 max-w-lg flex flex-col gap-5"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.8s ease 0.2s',
            }}
          >
            <p style={{ fontFamily: FONT_BODY, fontSize: '16px', lineHeight: 1.7, color: C.grey }}>
              Founded in 2020 out of Bangalore, Sangeeth Samuel set out to redefine the award industry. Frustrated by off-the-shelf catalog trophies, he envisioned trophies as physical art objects—sculptural milestones crafted specifically for the champion standing on the podium.
            </p>
            <blockquote
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: '1.45rem',
                lineHeight: 1.35,
                color: C.white,
                letterSpacing: '-0.01em',
                borderLeft: `2px solid ${C.grey}`,
                paddingLeft: '20px',
              }}
            >
              "A trophy isn't something you set on a shelf and forget — it's a piece of sculpture worth stopping for."
            </blockquote>
          </div>
        </div>

        {/* Real Founder Portrait Image */}
        <div
          className="relative aspect-[4/5] w-full max-w-md mx-auto md:mx-0 overflow-hidden border border-[#2b2b27]"
          style={{
            background: '#151513',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.9s ease 0.15s',
          }}
        >
          <img
            src="/owner.png"
            alt="Sangeeth Samuel Founder Portrait"
            loading="lazy"
            className="w-full h-full object-cover filter contrast-[1.05]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://www.sangeethsamueldesign.com/images/sangeeth.jpg';
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 09 Trophy Game Section — "THE PODIUM SHOWDOWN"                */
/* Replaces drag game with Tic-Tac-Toe and Rock-Paper-Scissors!  */
/* Winning reveals the real championship trophy with golden rays! */
/* ────────────────────────────────────────────────────────────── */

type Choice = 'rock' | 'paper' | 'scissors';

function RockPaperScissorsGame({ onWin }: { onWin: (trophyImg: string, trophyTitle: string) => void }) {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [aiChoice, setAiChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<'win' | 'lose' | 'draw' | null>(null);
  const [score, setScore] = useState(0);

  const trophies = [
    { img: '/trophy1.png', title: 'INRC Rally Gopuram Trophy' },
    { img: '/trophy3.png', title: 'The Apex Twisted Gold Star' },
    { img: '/trophy2.png', title: 'INRC Crimson Performance Monolith' },
    { img: '/trophy4.png', title: 'Embaixadores Do Rei Victory Shield' },
  ];

  const play = (choice: Choice) => {
    const choices: Choice[] = ['rock', 'paper', 'scissors'];
    // Studio AI choice
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    setPlayerChoice(choice);
    setAiChoice(computerChoice);

    if (choice === computerChoice) {
      setResult('draw');
    } else if (
      (choice === 'rock' && computerChoice === 'scissors') ||
      (choice === 'paper' && computerChoice === 'rock') ||
      (choice === 'scissors' && computerChoice === 'paper')
    ) {
      setResult('win');
      const newScore = score + 1;
      setScore(newScore);
      const unlockedTrophy = trophies[(newScore - 1) % trophies.length];
      onWin(unlockedTrophy.img, unlockedTrophy.title);
    } else {
      setResult('lose');
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-lg">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: ROCK — PAPER — SCISSORS (VICTORY STREAK: {score})
      </div>

      <p className="text-center text-sm" style={{ fontFamily: FONT_BODY, color: C.grey, lineHeight: 1.6 }}>
        Outsmart the Studio AI to claim your championship trophy on the podium.
      </p>

      <div className="flex justify-center gap-4 sm:gap-6 my-2">
        <button
          onClick={() => play('rock')}
          className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#66665e] transition-all rounded-xl min-w-[90px]"
        >
          <Square size={28} className="text-[#CDA352]" />
          <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white }}>STONE</span>
        </button>

        <button
          onClick={() => play('paper')}
          className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#66665e] transition-all rounded-xl min-w-[90px]"
        >
          <Hand size={28} className="text-[#F2F1EC]" />
          <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white }}>PAPER</span>
        </button>

        <button
          onClick={() => play('scissors')}
          className="flex flex-col items-center gap-2 p-5 border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] hover:border-[#66665e] transition-all rounded-xl min-w-[90px]"
        >
          <Scissors size={28} className="text-[#8C8C87]" />
          <span style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.white }}>SCISSORS</span>
        </button>
      </div>

      {result && (
        <div className="mt-2 text-center p-4 bg-[#141412] border border-[#292925] rounded-xl w-full">
          <div style={{ fontFamily: FONT_MONO, fontSize: '11px', color: C.grey }}>
            YOU CHOSE <span style={{ color: C.white }}>{playerChoice?.toUpperCase()}</span> | STUDIO CHOSE <span style={{ color: C.gold }}>{aiChoice?.toUpperCase()}</span>
          </div>
          <div
            className="mt-2 text-xl font-bold"
            style={{
              fontFamily: FONT_DISPLAY,
              color: result === 'win' ? C.gold : result === 'lose' ? '#e57373' : C.white,
            }}
          >
            {result === 'win' ? '🏆 YOU WIN THE MATCH!' : result === 'lose' ? 'STUDIO CLAIMS THE ROUND' : 'DRAW — TRY AGAIN'}
          </div>
        </div>
      )}
    </div>
  );
}

function TicTacToeGame({ onWin }: { onWin: (trophyImg: string, trophyTitle: string) => void }) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState<string | null>(null);

  const trophies = [
    { img: '/trophy1.png', title: 'INRC Rally Gopuram Trophy' },
    { img: '/trophy3.png', title: 'The Apex Twisted Gold Star' },
    { img: '/trophy2.png', title: 'INRC Crimson Performance Monolith' },
    { img: '/trophy4.png', title: 'Embaixadores Do Rei Victory Shield' },
  ];

  const checkWinner = (squares: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    if (squares.every((square) => square !== null)) return 'draw';
    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const nextBoard = [...board];
    nextBoard[index] = 'X';
    setBoard(nextBoard);

    const winResult = checkWinner(nextBoard);
    if (winResult) {
      setWinner(winResult);
      if (winResult === 'X') {
        const randomTrophy = trophies[Math.floor(Math.random() * trophies.length)];
        onWin(randomTrophy.img, randomTrophy.title);
      }
      return;
    }

    setIsPlayerTurn(false);

    // AI Turn (O)
    setTimeout(() => {
      const emptyIndices = nextBoard.reduce<number[]>((acc, cell, i) => (cell === null ? [...acc, i] : acc), []);
      if (emptyIndices.length > 0) {
        const aiMove = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        nextBoard[aiMove] = 'O';
        setBoard(nextBoard);

        const aiWinResult = checkWinner(nextBoard);
        if (aiWinResult) {
          setWinner(aiWinResult);
          if (aiWinResult === 'X') {
            const randomTrophy = trophies[Math.floor(Math.random() * trophies.length)];
            onWin(randomTrophy.img, randomTrophy.title);
          }
        }
      }
      setIsPlayerTurn(true);
    }, 500);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  };

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}>
        MODE: TIC-TAC-TOE (YOU: X | STUDIO: O)
      </div>

      <div className="grid grid-cols-3 gap-3 w-full aspect-square max-w-[280px]">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className="flex items-center justify-center border border-[#2d2d29] bg-[#141412] hover:bg-[#22221f] transition-all text-2xl font-bold rounded-lg"
            style={{ fontFamily: FONT_DISPLAY, color: cell === 'X' ? C.gold : cell === 'O' ? C.white : 'transparent' }}
          >
            {cell}
          </button>
        ))}
      </div>

      {winner && (
        <div className="text-center">
          <div
            className="text-xl font-bold"
            style={{ fontFamily: FONT_DISPLAY, color: winner === 'X' ? C.gold : winner === 'O' ? '#e57373' : C.white }}
          >
            {winner === 'X' ? '🏆 VICTORY! YOU WON THE TROPHY!' : winner === 'O' ? 'STUDIO TOOK THE PODIUM' : 'TIED MATCH'}
          </div>
          <button
            onClick={resetGame}
            className="mt-3 inline-flex items-center gap-2 text-xs"
            style={{ fontFamily: FONT_MONO, color: C.grey }}
          >
            <RotateCcw size={14} /> PLAY AGAIN
          </button>
        </div>
      )}
    </div>
  );
}

function TrophyGame() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  const [gameMode, setGameMode] = useState<'tictactoe' | 'rps'>('tictactoe');
  const [unlockedTrophy, setUnlockedTrophy] = useState<{ img: string; title: string } | null>(null);

  const handleWin = (trophyImg: string, trophyTitle: string) => {
    setUnlockedTrophy({ img: trophyImg, title: trophyTitle });
  };

  return (
    <section id="game" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.black }}>
      <ChapterMark index={7} total={8} label="THE PODIUM SHOWDOWN" className="top-8 right-6 md:right-12" />
      <div className="max-w-4xl mx-auto text-center">
        <Eyebrow>THINK YOU DESERVE ONE?</Eyebrow>
        <h2
          className="mt-6"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 0.98,
            fontSize: 'clamp(2.2rem, 6vw, 4.2rem)',
            color: C.white,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.8s ease',
          }}
        >
          PLAY FOR THE TROPHY
        </h2>

        {/* Game Mode Switcher */}
        <div className="mt-8 flex justify-center gap-3">
          <button
            onClick={() => setGameMode('tictactoe')}
            className={`px-5 py-2 rounded-full text-xs transition-all ${
              gameMode === 'tictactoe'
                ? 'bg-[#F2F1EC] text-[#0A0A09] font-bold'
                : 'border border-[#2d2d29] text-[#8C8C87] hover:text-white'
            }`}
            style={{ fontFamily: FONT_MONO }}
          >
            TIC-TAC-TOE
          </button>
          <button
            onClick={() => setGameMode('rps')}
            className={`px-5 py-2 rounded-full text-xs transition-all ${
              gameMode === 'rps'
                ? 'bg-[#F2F1EC] text-[#0A0A09] font-bold'
                : 'border border-[#2d2d29] text-[#8C8C87] hover:text-white'
            }`}
            style={{ fontFamily: FONT_MONO }}
          >
            STONE — PAPER — SCISSORS
          </button>
        </div>

        <div className="mt-12 min-h-[380px] flex flex-col items-center justify-center">
          {gameMode === 'tictactoe' ? (
            <TicTacToeGame onWin={handleWin} />
          ) : (
            <RockPaperScissorsGame onWin={handleWin} />
          )}

          {/* Trophy Reveal Section When Won */}
          {unlockedTrophy && (
            <div className="mt-12 p-8 bg-[#111110] border border-[#CDA352]/40 rounded-2xl max-w-lg w-full flex flex-col items-center animate-fade-in">
              <div className="flex items-center gap-2 text-xs text-[#CDA352]" style={{ fontFamily: FONT_MONO }}>
                <Sparkles size={16} /> TROPHY UNLOCKED
              </div>

              <h3
                className="mt-2 text-xl font-bold"
                style={{ fontFamily: FONT_DISPLAY, color: C.white }}
              >
                {unlockedTrophy.title}
              </h3>

              {/* Revealed Real Trophy Image */}
              <div className="mt-6 relative w-full aspect-square max-w-[260px] bg-[#080807] border border-[#232320] flex items-center justify-center p-4 rounded-xl shadow-2xl">
                <img
                  src={unlockedTrophy.img}
                  alt={unlockedTrophy.title}
                  className="max-h-full w-auto object-contain filter drop-shadow-[0_10px_25px_rgba(205,163,82,0.4)] animate-bounce-subtle"
                />
              </div>

              <p className="mt-4 text-xs text-[#8C8C87]" style={{ fontFamily: FONT_BODY }}>
                Commissioned & crafted by Sangeeth Samuel Design.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* 08 Studio Section                                              */
/* ────────────────────────────────────────────────────────────── */
const STUDIO_VALUES = [
  { title: 'RESPECT', body: 'Every client, partner, and craftsman is treated with absolute professional regard.' },
  { title: 'SERVICE', body: 'The object exists to honor the winner’s moment — engineered with purpose, not shortcuts.' },
  { title: 'COURAGE', body: 'Exploring audacious forms and raw material honesty over generic safety.' },
];

function Studio() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section id="studio" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.white }}>
      <ChapterMark index={8} total={8} label="STUDIO" dark={false} className="top-8 right-6 md:right-12" />
      <div className="max-w-6xl mx-auto">
        <Eyebrow dark={false}>DESIGNING FOR THE MOMENT</Eyebrow>
        <h2
          className="mt-5 max-w-2xl"
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.025em',
            lineHeight: 1.0,
            fontSize: 'clamp(2.2rem, 5.6vw, 4rem)',
            color: C.black,
          }}
        >
          OUR BANGALORE WORKSHOP
        </h2>
        <p className="mt-6 max-w-xl" style={{ fontFamily: FONT_BODY, fontSize: '17px', lineHeight: 1.7, color: '#57564f' }}>
          Sangeeth Samuel Design operates out of its own dedicated facility in Bangalore, maintaining complete hands-on control over design, prototyping, metal fabrication, and final hand-finishing.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {STUDIO_VALUES.map((v, i) => (
            <div
              key={v.title}
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(16px)',
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: '12px', letterSpacing: '0.16em', color: C.grey }}>{v.title}</div>
              <p className="mt-3 text-sm" style={{ fontFamily: FONT_BODY, lineHeight: 1.65, color: '#3a3a37' }}>{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Final CTA Section                                              */
/* ────────────────────────────────────────────────────────────── */
function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section ref={ref} className="relative w-full py-36 md:py-52 px-6 md:px-12 overflow-hidden" style={{ background: C.black }}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 'min(65vw, 360px)', opacity: inView ? 0.45 : 0, transition: 'opacity 1.6s ease' }}
      >
        <TrophyMark className="w-full h-auto" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <h2
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
            fontSize: 'clamp(2.4rem, 7.2vw, 5.4rem)',
            color: C.white,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 1s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          WHAT WILL YOUR MOMENT LOOK LIKE?
        </h2>
        <div className="mt-12 flex justify-center" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.4s' }}>
          <MagneticButton onClick={() => scrollToId('contact')}>START A COMMISSION</MagneticButton>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Contact & Footer Section                                       */
/* ────────────────────────────────────────────────────────────── */
function Contact() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section id="contact" ref={ref} className="relative w-full py-28 md:py-36 px-6 md:px-12" style={{ background: C.white }}>
      <ChapterMark index={8} total={8} label="CONTACT" dark={false} className="top-8 right-6 md:right-12" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-16">
        <div>
          <h2
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.98,
              fontSize: 'clamp(2.4rem, 6.4vw, 4.6rem)',
              color: C.black,
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.9s ease',
            }}
          >
            LET'S CREATE SOMETHING WORTH REMEMBERING.
          </h2>
          <div className="mt-10">
            <MagneticButton dark={false} onClick={() => (window.location.href = 'mailto:info@6t9th.com')}>
              START A PROJECT
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-col gap-8" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.3s' }}>
          <a href="mailto:info@6t9th.com" className="flex items-start gap-4 group">
            <Mail size={18} className="mt-1 shrink-0" color={C.grey} />
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>EMAIL</div>
              <div className="group-hover:opacity-70 transition-opacity" style={{ fontFamily: FONT_BODY, fontSize: '17px', color: C.black, fontWeight: 500 }}>
                info@6t9th.com
              </div>
            </div>
          </a>
          <a href="tel:+918884906969" className="flex items-start gap-4 group">
            <Phone size={18} className="mt-1 shrink-0" color={C.grey} />
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>PHONE</div>
              <div className="group-hover:opacity-70 transition-opacity" style={{ fontFamily: FONT_BODY, fontSize: '17px', color: C.black, fontWeight: 500 }}>
                +91 88849 06969 / +91 77955 26969
              </div>
            </div>
          </a>
          <div className="flex items-start gap-4">
            <MapPin size={18} className="mt-1 shrink-0" color={C.grey} />
            <div>
              <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>STUDIO WORKSHOP</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: '16px', color: C.black, lineHeight: 1.5 }}>
                No 3/1, Krishnareddy Industrial Area,<br />
                Dooravani Nagar, Vijinapura, Bangalore, India
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full px-6 md:px-12 py-16" style={{ background: C.black }}>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 0.98, fontSize: '1.7rem', color: C.white }}>
          SANGEETH<br />SAMUEL<br />DESIGN
        </div>

        <nav className="flex gap-8 flex-wrap" style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>
          {NAV_LINKS.map((l) => (
            <button key={l.label} onClick={() => scrollToId(l.href.slice(1))} className="hover:text-[#F2F1EC] transition-colors">
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-6">
          <a href="https://www.instagram.com/the6t9th/" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:opacity-70 transition-opacity text-[#8C8C87]">
            <Award size={18} />
          </a>
        </div>
      </div>
      <div
        className="max-w-6xl mx-auto mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
        style={{ borderTop: `1px solid ${C.line}`, fontFamily: FONT_MONO, fontSize: '10.5px', letterSpacing: '0.12em', color: '#5c5c58' }}
      >
        <div>© 2026 SANGEETH SAMUEL DESIGN. ALL RIGHTS RESERVED.</div>
        <div>WE DESIGN WHAT VICTORY LOOKS LIKE.</div>
      </div>
    </footer>
  );
}

/* ────────────────────────────────────────────────────────────── */
/* Main Application Assembly                                      */
/* ────────────────────────────────────────────────────────────── */
export default function SangeethSamuelDesign() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loading || menuOpen ? 'hidden' : 'auto';
  }, [loading, menuOpen]);

  const handleDone = useCallback(() => setLoading(false), []);

  return (
    <div style={{ background: C.black }} className="text-white min-h-screen selection:bg-[#F2F1EC] selection:text-[#0A0A09]">
      <style>{`${FONT_IMPORT}
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        a:focus-visible, button:focus-visible {
          outline: 1px solid #F2F1EC;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          * { animation-duration: 0.001ms !important; animation-iteration-count: 1 !important; transition-duration: 0.001ms !important; }
        }
      `}</style>

      {loading && <Preloader onDone={handleDone} />}
      <CustomCursor />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Manifesto />
        <Brands />
        <TrophyArchive />
        <Process />
        <Founder />
        <TrophyGame />
        <Studio />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

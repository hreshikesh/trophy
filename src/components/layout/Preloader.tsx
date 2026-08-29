import { useEffect, useState } from 'react';
import { FONT_DISPLAY, FONT_MONO } from '../shared/constants';

export function Preloader({ onDone }: { onDone: () => void }) {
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
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A09]"
      style={{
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
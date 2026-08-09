import React, { useEffect, useState } from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface PreloaderProps {
  onComplete: (images: HTMLImageElement[]) => void;
  totalFrames?: number;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, totalFrames = 240 }) => {
  const [progress, setProgress] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING FRAME BUFFER...');

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let isMounted = true;
    let count = 0;

    const padZero = (num: number) => String(num).padStart(3, '0');

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const filename = `/sequence/ezgif-frame-${padZero(i)}.jpg`;
      img.src = filename;

      const handleLoad = () => {
        if (!isMounted) return;
        count++;
        setLoadedCount(count);
        const percent = Math.floor((count / totalFrames) * 100);
        setProgress(percent);

        if (percent < 30) {
          setStatusText('BUFFERING CINEMATIC SECTIONS...');
        } else if (percent < 70) {
          setStatusText('CALIBRATING GRAVITATIONAL FRAME MATRIX...');
        } else if (percent < 99) {
          setStatusText('FINALIZING HIGH-DEFINITION CANVAS SYNC...');
        } else {
          setStatusText('SYSTEM READY — LAUNCHING EXPERIENTIAL ENGINE');
        }

        if (count === totalFrames) {
          setTimeout(() => {
            if (isMounted) {
              onComplete(loadedImages);
            }
          }, 600);
        }
      };

      img.onload = handleLoad;
      img.onerror = handleLoad; // fallback so application never hangs
      loadedImages[i - 1] = img;
    }

    return () => {
      isMounted = false;
    };
  }, [totalFrames, onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] text-white select-none">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(227,6,19,0.12)_0%,_transparent_70%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-md w-full px-6 text-center">
        {/* Animated Brand Emblem */}
        <div className="relative mb-8 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-md shadow-[0_0_40px_rgba(227,6,19,0.3)] animate-pulse">
            <Sparkles className="w-10 h-10 text-[#E30613] animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div className="absolute -inset-2 rounded-full border border-dashed border-[#0066FF]/30 animate-spin" style={{ animationDuration: '20s' }} />
        </div>

        {/* Brand Title */}
        <h1 className="font-bebas text-4xl tracking-widest bg-gradient-to-r from-white via-neutral-200 to-neutral-500 bg-clip-text text-transparent mb-1">
          ANTIGRAVITY
        </h1>
        <p className="font-mono text-xs text-neutral-400 tracking-[0.3em] uppercase mb-8">
          CINEMATIC KINETIC ENGINE v4.0
        </p>

        {/* Progress HUD Bar */}
        <div className="w-full bg-white/5 border border-white/10 rounded-full h-2 overflow-hidden mb-4 p-[2px] backdrop-blur-sm">
          <div
            className="h-full bg-gradient-to-r from-[#0066FF] via-purple-500 to-[#E30613] rounded-full transition-all duration-200 ease-out shadow-[0_0_15px_#E30613]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="flex items-center justify-between w-full font-mono text-xs text-neutral-400 mb-6">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
            {loadedCount} / {totalFrames} FRAMES
          </span>
          <span className="font-orbitron font-bold text-white text-base text-[#E30613]">
            {progress}%
          </span>
        </div>

        {/* Status Text */}
        <p className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest animate-pulse h-4">
          {statusText}
        </p>
      </div>
    </div>
  );
};

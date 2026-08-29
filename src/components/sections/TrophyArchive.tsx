import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { C, FONT_DISPLAY, FONT_MONO, FONT_BODY } from '../shared/constants';
import { ARCHIVE_PROJECTS } from '../shared/types';
import { ArchiveModal } from './ArchiveModal';

const premiumEase = [0.76, 0, 0.24, 1] as const;

// Precision tactile UI sound generator
const playSound = (type: 'swipe' | 'click' | 'hover') => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (type === 'click') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if (type === 'hover') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1200, now);
      gain.gain.setValueAtTime(0.015, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
      osc.start(now);
      osc.stop(now + 0.02);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(250, now);
      osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch (e) {
    // Fail silently
  }
};

export function TrophyArchive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Heavier, more luxurious 3D tilt tracking (Max 5 degrees instead of 12)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 150, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), { stiffness: 150, damping: 30 });

  const activeProject = ARCHIVE_PROJECTS[activeIndex];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current || isMobile) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovering(false);
  };

  const paginate = useCallback((direction: number) => {
    playSound('swipe');
    setActiveIndex((prev) => {
      let nextIndex = prev + direction;
      if (nextIndex < 0) nextIndex = ARCHIVE_PROJECTS.length - 1;
      if (nextIndex >= ARCHIVE_PROJECTS.length) nextIndex = 0;
      return nextIndex;
    });
  }, []);

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 40;
    if (info.offset.x < -threshold) paginate(1);
    else if (info.offset.x > threshold) paginate(-1);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') paginate(1);
      if (e.key === 'ArrowLeft') paginate(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [paginate]);

  // Clean, upright diagonal placement
  const getCardStyle = (index: number) => {
    const total = ARCHIVE_PROJECTS.length;
    const relIndex = (index - activeIndex + total) % total;

    let style = {
      left: '50%',
      top: '50%',
      scale: 0,
      opacity: 0,
      zIndex: 0,
      filter: 'blur(16px)',
      pointerEvents: 'none' as const,
    };

    if (relIndex === 0) {
      // CENTER ACTIVE
      style = {
        left: '50%',
        top: '50%',
        scale: isMobile ? 0.85 : 1,
        opacity: 1,
        zIndex: 30,
        filter: 'blur(0px)',
        pointerEvents: 'auto',
      };
    } else if (relIndex === 1) {
      // NEXT (Placed beautifully above controls)
      style = {
        left: isMobile ? '82%' : '80%',
        top: isMobile ? '75%' : '60%',
        scale: isMobile ? 0.35 : 0.4,
        opacity: 0.35,
        zIndex: 20,
        filter: 'blur(2px)',
        pointerEvents: 'auto',
      };
    } else if (relIndex === total - 1) {
      // PREVIOUS (Placed beautifully above description)
      style = {
        left: isMobile ? '18%' : '20%',
        top: isMobile ? '25%' : '40%',
        scale: isMobile ? 0.35 : 0.4,
        opacity: 0.35,
        zIndex: 20,
        filter: 'blur(2px)',
        pointerEvents: 'auto',
      };
    }

    return style;
  };

  return (
    <section
      id="work"
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[100dvh] min-h-full bg-[#0A0A09] text-[#F2F1EC] overflow-hidden select-none border-b border-[#232320]"
    >
      {/* Dynamic Ambient Spotlight */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <div className="w-[500px] h-[500px] bg-[#F2F1EC]/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="relative w-full h-full max-w-[1440px] mx-auto z-10 flex flex-col justify-between p-6 md:p-12 lg:p-16">
        
        {/* ================= TOP BAR ================= */}
        <div className="flex justify-between items-start z-40">
          {/* Top Left: Title */}
          <div className="max-w-[280px] lg:max-w-[380px] pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={`title-${activeIndex}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: premiumEase }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8C8C87]" />
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: '9px',
                      letterSpacing: '0.2em',
                      color: '#8C8C87',
                    }}
                  >
                    {activeProject.category.toUpperCase()} // {activeProject.year}
                  </span>
                </div>

                <h2
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.05,
                    fontSize: 'clamp(1.4rem, 2.8vw, 2.4rem)',
                  }}
                >
                  {activeProject.title}
                </h2>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Top Right: Details Action */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                playSound('click');
                setModalOpen(true);
              }}
              onMouseEnter={() => playSound('hover')}
              className="group flex items-center gap-3 px-5 py-2.5 border border-[#232320] hover:border-[#F2F1EC] bg-[#0A0A09]/50 backdrop-blur-md rounded-full transition-all duration-300 active:scale-95"
            >
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '9px',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                }}
              >
                SPECIFICATION
              </span>
              <ArrowUpRight
                size={14}
                className="text-[#8C8C87] group-hover:text-[#F2F1EC] transition-colors"
              />
            </button>
          </div>
        </div>

        {/* ================= 3D SPATIAL STAGE ================= */}
        <div className="absolute inset-0 z-20 overflow-hidden pointer-events-none">
          {ARCHIVE_PROJECTS.map((project, i) => {
            const style = getCardStyle(i);
            const isCurrent = (index: number) => index === activeIndex;

            return (
              <motion.div
                key={project.id}
                initial={false}
                animate={{
                  left: style.left,
                  top: style.top,
                  scale: style.scale,
                  opacity: style.opacity,
                  filter: style.filter,
                  zIndex: style.zIndex,
                  x: '-50%',
                  y: '-50%',
                }}
                transition={{ duration: 0.8, ease: premiumEase }}
                className="absolute w-[70vw] sm:w-[380px] lg:w-[460px] aspect-[3/4] pointer-events-auto"
                style={{ pointerEvents: style.pointerEvents }}
                drag={isCurrent(i) ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.1}
                onDragEnd={isCurrent(i) ? handleDragEnd : undefined}
              >
                <motion.div
                  style={{
                    rotateX: isCurrent(i) ? rotateX : 0,
                    rotateY: isCurrent(i) ? rotateY : 0,
                    transformStyle: 'preserve-3d',
                  }}
                  className="relative w-full h-full group"
                  onClick={() => {
                    if (!isCurrent(i)) {
                      const total = ARCHIVE_PROJECTS.length;
                      const relIndex = (i - activeIndex + total) % total;
                      paginate(relIndex === 1 ? 1 : -1);
                    }
                  }}
                  onMouseEnter={() => {
                    if (isCurrent(i)) setIsHovering(true);
                    else playSound('hover');
                  }}
                  onMouseLeave={() => isCurrent(i) && setIsHovering(false)}
                >
                  {/* Floating Trophy & Premium Hover Interaction */}
                  <motion.div
                    animate={isCurrent(i) ? { y: [-6, 6, -6] } : { y: 0 }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className={`relative w-full h-full flex items-center justify-center transition-transform duration-700 ${
                      isCurrent(i) && isHovering ? 'scale-105' : 'scale-100'
                    } ${isCurrent(i) ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'}`}
                  >
                    {/* Sweep Light Reflection on Hover */}
                    {isCurrent(i) && (
                      <motion.div
                        initial={{ left: '-100%' }}
                        animate={{ left: isHovering ? '200%' : '-100%' }}
                        transition={{ duration: 1.2, ease: 'easeInOut' }}
                        className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] z-20 pointer-events-none mix-blend-overlay"
                      />
                    )}

                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-contain pointer-events-none drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] z-10"
                      draggable={false}
                    />

                    {/* Ground shadow for center trophy */}
                    {isCurrent(i) && (
                      <div className="absolute bottom-[5%] w-[60%] h-6 bg-black/90 blur-xl rounded-[100%] -z-10 opacity-70 transition-transform duration-700"
                           style={{ transform: isHovering ? 'scale(0.8)' : 'scale(1)' }} />
                    )}
                  </motion.div>

                  {/* Glassmorphic wireframe label for non-active images */}
                  {!isCurrent(i) && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                      <div
                        className="bg-[#0A0A09]/60 backdrop-blur-md px-4 py-2 border border-[#232320] rounded-full text-[#F2F1EC]"
                        style={{ fontFamily: FONT_MONO, fontSize: '9px', letterSpacing: '0.15em' }}
                      >
                        {style.left === (isMobile ? '82%' : '80%') ? 'NEXT →' : '← PREV'}
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* ================= BOTTOM BAR ================= */}
        <div className="flex justify-between items-end z-40">
          {/* Bottom Left: Description */}
          <div className="max-w-[260px] lg:max-w-[320px] pointer-events-none border-l border-[#232320] pl-4">
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${activeIndex}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.4, ease: premiumEase }}
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: '12px',
                  lineHeight: 1.6,
                  color: '#8C8C87',
                }}
              >
                {activeProject.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Bottom Right: ONLY Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => paginate(-1)}
              onMouseEnter={() => playSound('hover')}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-[#232320] hover:border-[#F2F1EC] bg-[#0A0A09]/50 backdrop-blur-md transition-all duration-300 active:scale-95"
              aria-label="Previous Trophy"
            >
              <ChevronLeft size={16} className="text-[#F2F1EC]" />
            </button>

            <button
              onClick={() => paginate(1)}
              onMouseEnter={() => playSound('hover')}
              className="w-12 h-12 flex items-center justify-center rounded-full border border-[#232320] hover:border-[#F2F1EC] bg-[#0A0A09]/50 backdrop-blur-md transition-all duration-300 active:scale-95"
              aria-label="Next Trophy"
            >
              <ChevronRight size={16} className="text-[#F2F1EC]" />
            </button>
          </div>
        </div>
      </div>

      <ArchiveModal
        project={modalOpen ? activeProject : null}
        onClose={() => setModalOpen(false)}
      />
    </section>
  );
}
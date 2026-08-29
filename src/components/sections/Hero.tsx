import { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import heroImage from '../../assets/hero/hero.webp';

const premiumEase = [0.76, 0, 0.24, 1] as const;

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  // Pointer-driven 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 150,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 150,
    damping: 20,
  });
  const glowX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, 80]), {
    stiffness: 120,
    damping: 18,
  });
  const glowY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, 80]), {
    stiffness: 120,
    damping: 18,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yImage = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const lines = ['WE DESIGN', 'WHAT VICTORY', 'LOOKS LIKE.'];

  const textContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const textItem = {
    hidden: { y: '120%', rotate: 2 },
    show: {
      y: '0%',
      rotate: 0,
      transition: { duration: 1.2, ease: premiumEase },
    },
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = imageWrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.section
      ref={containerRef}
      id="home"
      style={{ opacity, backgroundColor: C.black }}
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 lg:px-16"
    >
      {/* Soft ambient glow */}
      <div
        className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-[0.08]"
        style={{ background: `radial-gradient(circle, ${C.white} 0%, transparent 70%)` }}
      />

      {/* Top meta */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease: premiumEase }}
        className="flex justify-between items-center w-full max-w-[1440px] mx-auto z-10"
        style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: C.grey }}
      >
      
        <div>INDIA / GLOBAL</div>
      </motion.div>

      {/* Main grid */}
      <div className="relative z-10 flex-1 flex items-center max-w-[1440px] mx-auto w-full py-16">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center w-full">
          {/* Text */}
          <motion.div className="pointer-events-none lg:col-span-7 z-20" style={{ y: yText }}>
            <motion.h1
              variants={textContainer}
              initial="hidden"
              animate="show"
              className="max-w-4xl"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.02em',
                lineHeight: 1,
                fontSize: 'clamp(2.4rem, 6vw, 5.5rem)',
                color: C.white,
              }}
            >
              {lines.map((line) => (
                <span key={line} className="block overflow-hidden pb-2">
                  <motion.span variants={textItem} className="block origin-bottom-left">
                    {line.includes('VICTORY') ? (
                      <span
                        className="italic pr-2"
                        style={{
                          background: `linear-gradient(135deg, ${C.white} 0%, ${C.grey} 100%)`,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          display: 'inline-block',
                        }}
                      >
                        {line}
                      </span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: premiumEase }}
              className="mt-10 flex flex-col gap-1.5 pl-4 border-l border-white/10"
              style={{ fontFamily: FONT_BODY, fontSize: '15px', color: C.grey, fontWeight: 400 }}
            >
              <span>Bespoke trophies & awards.</span>
              <span>Crafting objects of achievement.</span>
            </motion.div>
          </motion.div>

          {/* ── Image column ── */}
          <motion.div
            style={{ y: yImage }}
            className="relative w-full h-[50vh] lg:h-[70vh] flex items-center justify-center lg:col-span-5"
          >
            {/* Continuous float (up / down) — pauses feel on hover via scale parent */}
            <motion.div
              animate={{ y: [-14, 14, -14] }}
              transition={{
                duration: 5.5,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className="relative w-full h-full flex items-center justify-center"
              style={{ perspective: 900 }}
            >
              {/* Interactive tilt stage */}
              <motion.div
                ref={imageWrapRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={handleMouseLeave}
                style={{
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }}
                className="relative w-full h-full cursor-pointer"
              >
                {/* Cursor-following spotlight */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-20 rounded-sm mix-blend-soft-light"
                  style={{
                    opacity: hovered ? 0.55 : 0,
                    background: useTransform(
                      [glowX, glowY],
                      ([x, y]) =>
                        `radial-gradient(circle at ${x}% ${y}%, rgba(242,241,236,0.35) 0%, transparent 55%)`
                    ),
                    transition: 'opacity 0.4s ease',
                  }}
                />

                {/* Shine sweep on hover */}
                <motion.div
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-sm"
                  style={{ opacity: hovered ? 1 : 0 }}
                >
                  <motion.div
                    className="absolute top-0 bottom-0 w-1/3 skew-x-[-20deg]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)',
                    }}
                    initial={{ left: '-40%' }}
                    animate={hovered ? { left: '130%' } : { left: '-40%' }}
                    transition={{ duration: 0.9, ease: premiumEase }}
                  />
                </motion.div>

                {/* Outer glow ring — expands on hover */}
                <motion.div
                  className="absolute rounded-full pointer-events-none"
                  style={{
                    inset: '-8%',
                    background: `radial-gradient(circle, rgba(242,241,236,0.12) 0%, transparent 68%)`,
                    filter: 'blur(28px)',
                  }}
                  animate={{
                    opacity: hovered ? 0.9 : 0.25,
                    scale: hovered ? 1.08 : 1,
                  }}
                  transition={{ duration: 0.55, ease: premiumEase }}
                />

                {/* Thin frame that breathes on hover */}
                <motion.div
                  className="absolute -inset-3 lg:-inset-5 border rounded-sm pointer-events-none z-10"
                  style={{ borderColor: 'rgba(242,241,236,0.06)' }}
                  animate={{
                    borderColor: hovered
                      ? 'rgba(242,241,236,0.22)'
                      : 'rgba(242,241,236,0.06)',
                    scale: hovered ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                />

                {/* Image mask + scale */}
                <motion.div
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 1.4, delay: 0.4, ease: premiumEase }}
                  className="relative w-full h-full overflow-hidden rounded-sm"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.img
                    src={heroImage}
                    alt="Sangeeth Samuel Design Trophy"
                    initial={{ scale: 1.15, filter: 'blur(8px)' }}
                    animate={{
                      scale: hovered ? 1.06 : 1,
                      filter: 'blur(0px)',
                    }}
                    transition={{ duration: 0.7, ease: premiumEase }}
                    className="w-full h-full object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)] mix-blend-lighten select-none"
                    style={{ transform: 'translateZ(40px)' }}
                    draggable={false}
                  />
                </motion.div>

                {/* Soft reflection / floor shadow under image */}
                <motion.div
                  className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[55%] h-[8%] rounded-[100%] pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse, rgba(0,0,0,0.55) 0%, transparent 70%)',
                    filter: 'blur(6px)',
                  }}
                  animate={{
                    scaleX: hovered ? 1.15 : 1,
                    opacity: hovered ? 0.7 : 0.4,
                  }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

    </motion.section>
  );
}
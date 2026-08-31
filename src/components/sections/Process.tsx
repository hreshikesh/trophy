import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { Eyebrow } from '../shared/Eyebrow';

import image1 from '../../assets/process/image1.webp';
import image2 from '../../assets/process/image2.webp';
import image3 from '../../assets/process/image3.webp';
import image4 from '../../assets/process/image4.webp';
import image5 from '../../assets/process/image5.webp';
import image6 from '../../assets/process/image6.webp';

const PROCESS_STEPS = [
  {
    id: 'research',
    title: 'Research Based Approach',
    subtitle: 'Your unique needs are considered and followed by extensive research to deliver.',
    body: 'As a team we understand how crucial it is to empathize with the client on their needs. Our aim is to solve your problem typically through well researched options. We strive to set aside our assumptions and gain real insight into your needs as a client.',
    images: [image1, image2],
    labels: ['Discovery', 'Insight'],
  },
  {
    id: 'ideate',
    title: 'Define / Ideate',
    subtitle: 'Challenge Assumptions and Create Ideas',
    body: 'Once the first step is done, we are equipped with background and knowledge need to begin. Now is when we think "outside the box", look for alternative ways to solve the problem and identify innovative solutions to arrive at the perfect end result.',
    images: [image3, image4],
    labels: ['Concept', 'Form'],
  },
  {
    id: 'prototype',
    title: 'Prototype',
    subtitle: 'First look / Impression of The Design',
    body: 'This is an experimental phase. The aim is to identify the best possible solution for your desired product. Our team will produce some inexpensive, scaled-down versions of the product (or specific features found within the product) to investigate the ideas we’ve generated.',
    images: [image5, image6],
    labels: ['Make', 'Test'],
  },
];

const premiumEase = [0.76, 0, 0.24, 1] as const;
const AUTO_MS = 5000;

// Framer Motion variants declaration
const wipeVariants: Variants = {
  initial: (direction: number) => ({
    clipPath: direction >= 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)',
    opacity: 1,
  }),
  animate: {
    clipPath: 'inset(0 0 0 0)',
    opacity: 1,
    transition: { duration: 0.7, ease: premiumEase },
  },
  exit: (direction: number) => ({
    clipPath: direction >= 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)',
    opacity: 1,
    transition: { duration: 0.7, ease: premiumEase },
  }),
};

export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const touchY = useRef(0);

  const goTo = useCallback((index: number, dir = 1) => {
    setDirection(dir);
    setActive((index + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  }, []);

  // Auto-advance
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => goTo(active + 1, 1), AUTO_MS);
    return () => clearInterval(t);
  }, [active, paused, goTo]);

  const step = PROCESS_STEPS[active];

  return (
    <section
      id="process"
      className="relative w-full bg-[#F2F1EC] text-[#0A0A09] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(10,10,9,0.02), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <Eyebrow dark={false}>OUR METHODOLOGY</Eyebrow>
            <h2
              className="mt-5"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
                color: C?.black ?? '#0A0A09',
              }}
            >
              Grounded in respect.
              <br />
              Driven by service.
              <br />
              <span className="text-[#8C8C87] hover:text-[#0A0A09] transition-colors duration-500">
                Defined by courage.
              </span>
            </h2>
          </div>
        </div>

        {/* ── Main Stage ── */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          
          {/* Visual Showcase (Interactive hover container) */}
          <div
            className="group/stage lg:col-span-6 relative h-[42vh] min-h-[340px] md:h-[530px] rounded-sm overflow-hidden bg-[#EAE9E0] border border-[#DEDCD3] shadow-sm transition-all duration-500 hover:shadow-xl"
            onTouchStart={(e) => {
              touchY.current = e.touches[0].clientY;
            }}
            onTouchEnd={(e) => {
              const dy = touchY.current - e.changedTouches[0].clientY;
              if (Math.abs(dy) < 40) return;
              goTo(active + (dy > 0 ? 1 : -1), dy > 0 ? 1 : -1);
            }}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={step.id}
                custom={direction}
                variants={wipeVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0"
              >
                {/* Primary Image with subtle zoom on container hover */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={step.images[0]}
                    alt={step.labels[0]}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover/stage:scale-105"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F2F1EC]/90 via-[#F2F1EC]/20 to-transparent" />
                </div>

                {/* Overlapping Secondary Floating Card (Interactive Hover Lift) */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                    boxShadow: '0 25px 45px rgba(0,0,0,0.22)',
                  }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                  className="group/card absolute right-5 bottom-5 w-[42%] aspect-[4/5] border border-black/10 overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.15)] bg-[#F2F1EC] cursor-pointer rounded-sm"
                >
                  <img
                    src={step.images[1]}
                    alt={step.labels[1]}
                    className="w-full h-full object-contain p-2 transition-transform duration-700 ease-out group-hover/card:scale-110"
                    draggable={false}
                  />
                  {/* Subtle Badge Tag inside the floating card */}
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 bg-black/60 backdrop-blur-sm text-[8px] text-white tracking-widest font-mono uppercase rounded-[2px] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                    {step.labels[1]}
                  </span>
                </motion.div>

                {/* Corner Labels with Hover Blur */}
                <div
                  className="absolute top-5 left-5 px-3 py-1.5 border border-black/10 bg-[#F2F1EC]/80 backdrop-blur-md rounded-sm transition-all duration-300 hover:bg-[#F2F1EC] hover:shadow-md"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: '9px',
                    letterSpacing: '0.18em',
                    color: C?.black ?? '#0A0A09',
                  }}
                >
                  {step.labels[0].toUpperCase()}
                </div>
                
                <div
                  className="absolute bottom-5 left-5 transition-colors duration-300 hover:text-black"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: '10px',
                    letterSpacing: '0.16em',
                    color: '#57564f',
                  }}
                >
                  0{active + 1} — {step.title.toUpperCase()}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Auto-play progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-black/10 z-20">
              <motion.div
                key={`bar-${active}-${paused}`}
                className="h-full bg-[#0A0A09]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{ duration: paused ? 0 : AUTO_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
          </div>

          {/* ── Steps Accordion (Interactive Hover Activation) ── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="border-t border-[#DEDCD3]">
              {PROCESS_STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(i, i > active ? 1 : -1)}
                    onMouseEnter={() => {
                      if (active !== i) goTo(i, i > active ? 1 : -1);
                    }}
                    className="w-full text-left group relative border-b border-[#DEDCD3] py-6 md:py-7 transition-all duration-300 hover:bg-black/[0.03] cursor-pointer"
                    style={{ background: on ? 'rgba(10,10,9,0.03)' : 'transparent' }}
                  >
                    {/* Active/Hover edge line */}
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[3px] origin-center transition-all duration-500"
                      style={{
                        background: C?.black ?? '#0A0A09',
                        transform: on ? 'scaleY(1)' : 'scaleY(0)',
                      }}
                    />

                    <div className="flex items-start gap-5 md:gap-6 pl-4 md:pl-6 pr-4">
                      {/* Step Number with micro hover slide */}
                      <span
                        className="shrink-0 pt-1 transition-all duration-300 font-mono group-hover:translate-x-0.5"
                        style={{
                          fontSize: '11px',
                          letterSpacing: '0.14em',
                          color: on ? (C?.black ?? '#0A0A09') : '#8C8C87',
                        }}
                      >
                        0{i + 1}
                      </span>

                      {/* Step Content */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3
                            className="transition-all duration-300 group-hover:text-[#0A0A09] group-hover:translate-x-1"
                            style={{
                              fontFamily: FONT_DISPLAY,
                              fontWeight: 800,
                              fontSize: 'clamp(1.15rem, 2vw, 1.55rem)',
                              letterSpacing: '-0.02em',
                              color: on ? (C?.black ?? '#0A0A09') : '#8C8C87',
                            }}
                          >
                            {s.title}
                          </h3>

                          {/* Interactive subtle Arrow icon on hover/active */}
                          <span
                            className={`text-sm transition-all duration-300 ${
                              on
                                ? 'opacity-100 translate-x-0 text-black'
                                : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-[#8C8C87]'
                            }`}
                          >
                            →
                          </span>
                        </div>

                        <AnimatePresence initial={false}>
                          {on && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease: premiumEase }}
                              className="overflow-hidden"
                            >
                              <p
                                className="mt-3.5"
                                style={{
                                  fontFamily: FONT_BODY,
                                  fontSize: '13px',
                                  fontWeight: 600,
                                  color: '#2a2a27',
                                  lineHeight: 1.5,
                                }}
                              >
                                {s.subtitle}
                              </p>
                              <p
                                className="mt-2.5 max-w-md"
                                style={{
                                  fontFamily: FONT_BODY,
                                  fontSize: '14px',
                                  lineHeight: 1.7,
                                  color: '#57564f',
                                }}
                              >
                                {s.body}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Manual Navigation Arrows with micro bouncy hover */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() => goTo(active - 1, -1)}
                className="group w-11 h-11 rounded-full border border-[#DEDCD3] hover:border-[#0A0A09] hover:bg-[#0A0A09] hover:text-[#F2F1EC] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center text-[#0A0A09] shadow-sm"
                style={{ fontFamily: FONT_MONO, fontSize: '14px' }}
              >
                <span className="transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
              </button>
              <button
                type="button"
                aria-label="Next step"
                onClick={() => goTo(active + 1, 1)}
                className="group w-11 h-11 rounded-full border border-[#DEDCD3] hover:border-[#0A0A09] hover:bg-[#0A0A09] hover:text-[#F2F1EC] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center text-[#0A0A09] shadow-sm"
                style={{ fontFamily: FONT_MONO, fontSize: '14px' }}
              >
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const VALUES = ['RESPECT', 'SERVICE', 'COURAGE'];
const premiumEase = [0.76, 0, 0.24, 1] as const;
const AUTO_MS = 5000;

export function Process() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [direction, setDirection] = useState(1);
  const touchY = useRef(0);

  const goTo = useCallback((index: number, dir = 1) => {
    setDirection(dir);
    setActive((index + PROCESS_STEPS.length) % PROCESS_STEPS.length);
  }, []);

  // Auto-advance — keeps the section alive without user input
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => goTo(active + 1, 1), AUTO_MS);
    return () => clearInterval(t);
  }, [active, paused, goTo]);

  const step = PROCESS_STEPS[active];

  return (
    <section
      id="process"
      className="relative w-full bg-[#0A0A09] text-[#F2F1EC] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Soft vignette only — no noise/blur layers */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 20% 50%, rgba(242,241,236,0.04), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-24 md:py-32">
        {/* ── Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <Eyebrow dark={true}>OUR METHODOLOGY</Eyebrow>
            <h2
              className="mt-5"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.98,
                fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
                color: C.white,
              }}
            >
              Grounded in respect.
              <br />
              Driven by service.
              <br />
              <span style={{ color: C.grey }}>Defined by courage.</span>
            </h2>
          </div>

          {/* Values as living pills */}
          {/* <div className="flex flex-wrap gap-2">
            {VALUES.map((v, i) => (
              <motion.span
                key={v}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease: premiumEase }}
                className="px-4 py-2 border border-[#232320] rounded-full"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  color: active === i ? C.white : C.grey,
                  borderColor: active === i ? 'rgba(242,241,236,0.35)' : '#232320',
                  background: active === i ? 'rgba(242,241,236,0.04)' : 'transparent',
                }}
              >
                {v}
              </motion.span>
            ))}
          </div> */}
        </div>

        {/* ── Main stage ── */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Visual — clip-path wipe (GPU cheap) */}
          <div
            className="lg:col-span-6 relative h-[42vh] min-h-[320px] md:h-[520px] rounded-sm overflow-hidden bg-[#111110] border border-[#232320]"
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
                initial={(d: number) => ({
                  clipPath: d >= 0 ? 'inset(0 0 100% 0)' : 'inset(100% 0 0 0)',
                  opacity: 1,
                })}
                animate={{ clipPath: 'inset(0 0 0 0)' }}
                exit={(d: number) => ({
                  clipPath: d >= 0 ? 'inset(100% 0 0 0)' : 'inset(0 0 100% 0)',
                  opacity: 1,
                })}
                transition={{ duration: 0.7, ease: premiumEase }}
                className="absolute inset-0"
              >
                {/* Primary */}
                <div className="absolute inset-0">
                  <img
                    src={step.images[0]}
                    alt={step.labels[0]}
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09]/70 via-transparent to-transparent" />
                </div>

                {/* Overlapping secondary card */}
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.25, duration: 0.6, ease: premiumEase }}
                  className="absolute right-5 bottom-5 w-[42%] aspect-[4/5] border border-white/15 overflow-hidden shadow-2xl"
                >
                  <img
                    src={step.images[1]}
                    alt={step.labels[1]}
                    className="w-full h-full object-contain"
                    draggable={false}
                  />
                </motion.div>

                {/* Corner labels */}
                <div
                  className="absolute top-5 left-5 px-3 py-1.5 border border-white/15 bg-[#0A0A09]/55 backdrop-blur-sm"
                  style={{ fontFamily: FONT_MONO, fontSize: '9px', letterSpacing: '0.18em' }}
                >
                  {step.labels[0].toUpperCase()}
                </div>
                <div
                  className="absolute bottom-5 left-5"
                  style={{ fontFamily: FONT_MONO, fontSize: '10px', letterSpacing: '0.16em', color: C.grey }}
                >
                  0{active + 1} — {step.title.toUpperCase()}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Auto-play progress bar */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/10 z-20">
              <motion.div
                key={`bar-${active}-${paused}`}
                className="h-full bg-[#F2F1EC]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: paused ? 0 : 1 }}
                transition={{ duration: paused ? 0 : AUTO_MS / 1000, ease: 'linear' }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
          </div>

          {/* Steps */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="border-t border-[#232320]">
              {PROCESS_STEPS.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goTo(i, i > active ? 1 : -1)}
                    className="w-full text-left group relative border-b border-[#232320] py-6 md:py-7 transition-colors"
                    style={{ background: on ? 'rgba(242,241,236,0.03)' : 'transparent' }}
                  >
                    {/* Active edge */}
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[2px] origin-center transition-transform duration-500"
                      style={{
                        background: C.white,
                        transform: on ? 'scaleY(1)' : 'scaleY(0)',
                      }}
                    />

                    <div className="flex gap-5 md:gap-6 pl-4 md:pl-5">
                      <span
                        className="shrink-0 pt-1 transition-colors duration-300"
                        style={{
                          fontFamily: FONT_MONO,
                          fontSize: '11px',
                          letterSpacing: '0.14em',
                          color: on ? C.white : C.grey,
                        }}
                      >
                        0{i + 1}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3
                            className="transition-colors duration-300"
                            style={{
                              fontFamily: FONT_DISPLAY,
                              fontWeight: 800,
                              fontSize: 'clamp(1.15rem, 2vw, 1.55rem)',
                              letterSpacing: '-0.02em',
                              color: on ? C.white : '#6a6963',
                            }}
                          >
                            {s.title}
                          </h3>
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
                                className="mt-3"
                                style={{
                                  fontFamily: FONT_BODY,
                                  fontSize: '13px',
                                  fontWeight: 600,
                                  color: '#C9C7BC',
                                  lineHeight: 1.5,
                                }}
                              >
                                {s.subtitle}
                              </p>
                              <p
                                className="mt-3 max-w-md"
                                style={{
                                  fontFamily: FONT_BODY,
                                  fontSize: '14px',
                                  lineHeight: 1.7,
                                  color: C.grey,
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

            {/* Manual arrows */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous step"
                onClick={() => goTo(active - 1, -1)}
                className="w-11 h-11 rounded-full border border-[#232320] hover:border-[#F2F1EC] transition-colors flex items-center justify-center"
                style={{ fontFamily: FONT_MONO, fontSize: '14px' }}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next step"
                onClick={() => goTo(active + 1, 1)}
                className="w-11 h-11 rounded-full border border-[#232320] hover:border-[#F2F1EC] transition-colors flex items-center justify-center"
                style={{ fontFamily: FONT_MONO, fontSize: '14px' }}
              >
                →
              </button>
              {/* <span
                className="ml-3"
                style={{ fontFamily: FONT_MONO, fontSize: '10px', letterSpacing: '0.16em', color: C.grey }}
              >
                HOVER TO PAUSE · AUTO {AUTO_MS / 1000}S
              </span> */}
            </div>
          </div>
        </div>

        {/* ── Film strip of all 6 images ── */}
        {/* <div className="mt-16 md:mt-20 pt-8 border-t border-[#232320]">
          <div
            className="mb-5 flex justify-between items-center"
            style={{ fontFamily: FONT_MONO, fontSize: '10px', letterSpacing: '0.18em', color: C.grey }}
          >
            <span>WORKSHOP ARCHIVE</span>
            <span>06 FRAMES</span>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
            {PROCESS_STEPS.flatMap((s, si) =>
              s.images.map((src, ii) => {
                const globalIndex = si * 2 + ii;
                const lit = si === active;
                return (
                  <button
                    key={globalIndex}
                    type="button"
                    onClick={() => goTo(si, si > active ? 1 : -1)}
                    className="relative aspect-[4/5] overflow-hidden border transition-all duration-500"
                    style={{
                      borderColor: lit ? 'rgba(242,241,236,0.35)' : '#232320',
                      opacity: lit ? 1 : 0.4,
                      transform: lit ? 'translateY(-4px)' : 'none',
                    }}
                  >
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-contain"
                      loading="lazy"
                      draggable={false}
                    />
                    <span
                      className="absolute bottom-1.5 left-1.5"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: '8px',
                        letterSpacing: '0.12em',
                        color: '#F2F1EC',
                        textShadow: '0 1px 4px rgba(0,0,0,0.8)',
                      }}
                    >
                      {String(globalIndex + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div> */}
      </div>
    </section>
  );
}
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { Eyebrow } from '../shared/Eyebrow';

// Verified partners from Sangeeth Samuel Design (6t9th)
const BRAND_PARTNERS = [
  { name: 'INRC RALLY', label: 'Indian National Rally Championship' },
  { name: 'FMSCI', label: 'Federation of Motor Sports Clubs of India' },
  { name: 'BLUEBAND SPORTS', label: 'Official Promoter — INRC' },
  { name: 'CASC COIMBATORE', label: 'Coimbatore Auto Sports Club' },
  { name: 'MMSC CHENNAI', label: 'Madras Motor Sports Club' },
  { name: 'GODSPEED RACING', label: 'Motorsport & Event Organizers' },
];

const premiumEase = [0.76, 0, 0.24, 1] as const;

function MarqueeRow({
  items,
  direction = 'left',
  duration = 40,
}: {
  items: typeof BRAND_PARTNERS;
  direction?: 'left' | 'right';
  duration?: number;
}) {
  // Duplicate enough times for a seamless loop on wide screens
  const loop = [...items, ...items, ...items, ...items];

  return (
    <div className="relative flex overflow-hidden py-6">
      {/* edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 z-10"
        style={{
          background: `linear-gradient(to right, ${C.black}, transparent)`,
        }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 z-10"
        style={{
          background: `linear-gradient(to left, ${C.black}, transparent)`,
        }}
      />

      <motion.div
        className="flex shrink-0 items-center gap-0"
        animate={{ x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          x: {
            duration,
            repeat: Infinity,
            ease: 'linear',
            repeatType: 'loop',
          },
        }}
        style={{ width: 'max-content' }}
      >
        {loop.map((brand, i) => (
          <div key={`${brand.name}-${i}`} className="flex items-center">
            <div className="group flex flex-col items-start px-10 md:px-14 cursor-default">
              <span
                className="transition-colors duration-500 group-hover:text-[#F2F1EC]"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 900,
                  fontSize: 'clamp(1.1rem, 2.2vw, 1.65rem)',
                  letterSpacing: '0.06em',
                  color: 'rgba(242,241,236,0.55)',
                  whiteSpace: 'nowrap',
                }}
              >
                {brand.name}
              </span>
              <span
                className="mt-1.5 transition-colors duration-500 group-hover:text-[#8C8C87]"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '10px',
                  letterSpacing: '0.16em',
                  color: 'rgba(140,140,135,0.45)',
                  whiteSpace: 'nowrap',
                }}
              >
                {brand.label}
              </span>
            </div>

            {/* separator dot */}
            <span
              className="mx-2 h-[3px] w-[3px] rounded-full shrink-0"
              style={{ background: 'rgba(242,241,236,0.18)' }}
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Brands() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const lineWidth = useTransform(scrollYProgress, [0.1, 0.35], ['0%', '100%']);

  return (
    <section
      id="brands"
      ref={containerRef}
      className="relative w-full py-12 md:py-12 overflow-hidden"
      style={{ backgroundColor: C.black }}
    >
     
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <div className="max-w-3xl">
          <Eyebrow dark={true}>COMMISSIONED BY CHAMPIONSHIPS</Eyebrow>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, ease: premiumEase }}
            className="mt-7"
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.025em',
              lineHeight: 1.05,
              // smaller, more editorial
              fontSize: 'clamp(1.75rem, 3.8vw, 3rem)',
              color: C.white,
            }}
          >
            Built for national rallies and motorsport championships.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.15, ease: premiumEase }}
            className="mt-6 max-w-xl"
            style={{
              fontFamily: FONT_BODY,
              fontSize: '15.5px',
              color: C.grey,
              lineHeight: 1.7,
            }}
          >
            From the Indian National Rally Championship to premier clubs under
            FMSCI, 6t9th crafts one-of-a-kind trophies for moments that become
            legacy.
          </motion.p>
        </div>

        {/* Scroll line */}
        <div className="mt-14 mb-6">
          <motion.div style={{ width: lineWidth }} className="h-px bg-white/10" />
        </div>
      </div>

      {/* Dual marquee — full bleed */}
      <div className="mt-4 flex flex-col gap-1 border-y border-white/[0.06]">
        {/* Row 1 — left */}
        <MarqueeRow items={BRAND_PARTNERS} direction="left" duration={42} />

        {/* thin center rule */}
        <div className="h-px w-full bg-white/[0.05]" />

        {/* Row 2 — right (reversed order feels richer) */}
        <MarqueeRow
          items={[...BRAND_PARTNERS].reverse()}
          direction="right"
          duration={48}
        />
      </div>

      {/* Footer strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 mt-14 flex justify-between items-center"
        style={{
          fontFamily: FONT_MONO,
          fontSize: '10px',
          letterSpacing: '0.18em',
          color: C.grey,
        }}
      >
        <span>100% BESPOKE ARTWORK</span>
        <span className="hidden sm:inline">NO MASS PRODUCTION</span>
        <span>EST. 2020</span>
      </motion.div>
    </section>
  );
}
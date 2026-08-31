import { motion, type Variants } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { Eyebrow } from '../shared/Eyebrow';

// Premium cubic-bezier easing curve
const transitionEase = [0.16, 1, 0.3, 1] as const;

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: transitionEase },
  },
};

const quoteVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: transitionEase },
  },
};

const imageWrapperVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 30 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1, ease: transitionEase },
  },
};

export function Founder() {
  const whiteColor = C?.white ?? '#FFFFFF';
  const greyColor = C?.grey ?? '#8C8C87';

  return (
    <section
      id="founder"
      className="relative w-full py-20 sm:py-28 md:py-36 px-5 sm:px-8 md:px-12 lg:px-16 bg-[#0A0A09] text-white overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full opacity-20 blur-[100px]"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-32 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full opacity-10 blur-[120px]"
        style={{
          background: 'radial-gradient(circle, rgba(218,165,32,0.2) 0%, transparent 70%)',
        }}
      />

      {/* Chapter Marker */}
      <ChapterMark
        index={6}
        total={8}
        label="FOUNDER"
        className="top-6 sm:top-8 right-5 sm:right-8 md:right-12 lg:right-16"
      />

      <div className="max-w-[1440px] mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 sm:gap-14 lg:gap-20 items-center"
        >
          {/* Left Column: Story & Philosophy */}
          <div className="flex flex-col z-10">
            <motion.div variants={fadeUpVariants}>
              <Eyebrow>THE MIND BEHIND THE OBJECT</Eyebrow>
            </motion.div>

            {/* Founder Name */}
            <motion.h2
              variants={fadeUpVariants}
              className="mt-5 sm:mt-6"
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.95,
                fontSize: 'clamp(2.2rem, 6.5vw, 4.8rem)',
                color: whiteColor,
              }}
            >
              SANGEETH <br className="hidden sm:inline" />
              SAMUEL
            </motion.h2>

            {/* Monospace Subtitle / Meta Tag */}
            <motion.div
              variants={fadeUpVariants}
              className="flex items-center gap-3 mt-4"
              style={{
                fontFamily: FONT_MONO,
                fontSize: '11px',
                letterSpacing: '0.18em',
                color: greyColor,
              }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500/80 animate-pulse" />
              FOUNDER & PRINCIPAL DESIGNER
            </motion.div>

            {/* Narrative & Quote */}
            <div className="mt-8 sm:mt-10 max-w-xl flex flex-col gap-6 sm:gap-8">
              <motion.p
                variants={fadeUpVariants}
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 'clamp(14px, 1.8vw, 16px)',
                  lineHeight: 1.8,
                  color: '#B0AFA7',
                }}
              >
                Founded in 2020 out of Bangalore, Sangeeth Samuel set out to redefine the award industry. Frustrated by off-the-shelf catalog trophies, he envisioned trophies as physical art objects—sculptural milestones crafted specifically for the champion standing on the podium.
              </motion.p>

              {/* Quote Container */}
              <motion.blockquote
                variants={quoteVariants}
                className="relative pl-6 sm:pl-8 py-2 border-l-2"
                style={{ borderColor: 'rgba(255, 255, 255, 0.25)' }}
              >
                <span
                  className="absolute -top-3 left-3 text-3xl select-none opacity-20"
                  style={{ fontFamily: FONT_DISPLAY }}
                >
                  “
                </span>
                <p
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontWeight: 600,
                    fontSize: 'clamp(1.15rem, 2.5vw, 1.45rem)',
                    lineHeight: 1.45,
                    color: whiteColor,
                    letterSpacing: '-0.01em',
                  }}
                >
                  "A trophy isn't something you set on a shelf and forget — it's a piece of sculpture worth stopping for."
                </p>
              </motion.blockquote>

              {/* Ethos Pills */}
              <motion.div
                variants={fadeUpVariants}
                className="flex flex-wrap gap-2.5 pt-2"
              >
                {['EST. 2020', 'BANGALORE ATELIER', 'BESPOKE METALLURGY'].map((badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm text-[10px] tracking-widest uppercase font-mono"
                    style={{ color: '#8C8C87' }}
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right Column: Founder Portrait */}
          <motion.div
            variants={imageWrapperVariants}
            className="relative w-full max-w-[360px] sm:max-w-md mx-auto lg:mx-0 lg:ml-auto"
          >
            {/* Outer technical corners */}
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t border-l border-white/30 z-20 pointer-events-none" />
            <div className="absolute -top-2 -right-2 w-4 h-4 border-t border-r border-white/30 z-20 pointer-events-none" />
            <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b border-l border-white/30 z-20 pointer-events-none" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b border-r border-white/30 z-20 pointer-events-none" />

            {/* Image Container with Glow & Mask */}
            <div className="group relative aspect-[4/5] w-full overflow-hidden border border-[#2b2b27] bg-[#151513] shadow-2xl">
              <motion.img
                src="/owner.png"
                alt="Sangeeth Samuel - Founder & Principal Designer"
                loading="lazy"
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.8, ease: transitionEase }}
                className="w-full h-full object-cover filter contrast-[1.06] grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    'https://www.sangeethsamueldesign.com/images/sangeeth.jpg';
                }}
              />

              {/* Bottom Subtle Gradient for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A09] via-transparent to-transparent opacity-60" />

              {/* Corner Tag */}
              <div
                className="absolute bottom-4 left-4 right-4 flex items-center justify-between px-3.5 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-sm"
                style={{ fontFamily: FONT_MONO, fontSize: '9px', letterSpacing: '0.16em' }}
              >
                <span className="text-white/80">SANGEETH SAMUEL</span>
          
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
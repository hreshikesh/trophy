import { motion, type Variants } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { SectionHeader } from '../shared/SectionHeader';
import { useInView } from '../shared/hooks';

const premiumEase = [0.16, 1, 0.3, 1] as const;

const STUDIO_VALUES = [
  {
    title: 'RESPECT',
    body: 'Every client, partner, and craftsman is treated with absolute professional regard.',
    meta: 'CRAFT · DIALOGUE',
  },
  {
    title: 'SERVICE',
    body: "The object exists to honor the winner's moment — engineered with purpose, not shortcuts.",
    meta: 'PURPOSE · PRECISION',
  },
  {
    title: 'COURAGE',
    body: 'Exploring audacious forms and raw material honesty over generic safety.',
    meta: 'FORM · RISK',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: premiumEase },
  },
};

const barVariants: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.9, ease: premiumEase },
  },
};

export function Studio() {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section
      id="studio"
      ref={ref}
      className="relative w-full py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#F2F1EC] text-[#0A0A09] overflow-hidden"
    >
      {/* Soft vignette */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 80% 20%, rgba(10,10,9,0.03), transparent 70%)',
        }}
      />

      <ChapterMark
        index={8}
        total={8}
        label="STUDIO"
        dark={false}
        className="top-8 right-6 md:right-12 lg:right-16"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <SectionHeader
          eyebrow="DESIGNING FOR THE MOMENT"
          title="OUR BANGALORE WORKSHOP"
          description="Sangeeth Samuel Design operates out of its own dedicated facility in Bangalore, maintaining complete hands-on control over design, prototyping, metal fabrication, and final hand-finishing."
          dark={false}
          inView={inView}
        />

        {/* Values grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-16 md:mt-20 grid md:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {STUDIO_VALUES.map((v, i) => (
            <motion.article
              key={v.title}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: premiumEase }}
              className="group relative flex flex-col p-6 md:p-7 rounded-sm border border-[#DEDCD3] bg-[#F7F6F1]/80 hover:bg-white hover:border-[#0A0A09]/20 hover:shadow-[0_18px_40px_rgba(10,10,9,0.06)] transition-colors duration-500"
            >
              {/* Top rule that draws in */}
              <motion.div
                variants={barVariants}
                className="absolute top-0 left-6 right-6 h-[2px] origin-left bg-[#0A0A09]"
                style={{ transformOrigin: 'left center' }}
              />

              {/* Index + title row */}
              <div className="flex items-start justify-between gap-4">
                <div
                  className="transition-colors duration-300 group-hover:text-[#0A0A09]"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: '11px',
                    letterSpacing: '0.16em',
                    color: '#8C8C87',
                  }}
                >
                  0{i + 1}
                </div>

                <span
                  className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: '9px',
                    letterSpacing: '0.18em',
                    color: '#8C8C87',
                  }}
                >
                  {v.meta}
                </span>
              </div>

              <h3
                className="mt-5 transition-transform duration-500 group-hover:translate-x-0.5"
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontWeight: 800,
                  fontSize: 'clamp(1.35rem, 2.2vw, 1.75rem)',
                  letterSpacing: '-0.02em',
                  color: C.black ?? '#0A0A09',
                }}
              >
                {v.title}
              </h3>

              {/* Accent dash under title */}
              <div className="mt-3 h-[1px] w-8 bg-[#0A0A09]/25 group-hover:w-14 group-hover:bg-[#0A0A09] transition-all duration-500" />

              <p
                className="mt-5 text-[15px] flex-1"
                style={{
                  fontFamily: FONT_BODY,
                  lineHeight: 1.75,
                  color: '#3a3a37',
                }}
              >
                {v.body}
              </p>

              {/* Bottom hover cue */}
              <div
                className="mt-8 flex items-center gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '10px',
                  letterSpacing: '0.16em',
                  color: '#0A0A09',
                }}
              >
                <span className="w-4 h-[1px] bg-[#0A0A09]" />
                CORE VALUE
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Workshop strip / meta footer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.45, ease: premiumEase }}
          className="mt-14 md:mt-16 pt-8 border-t border-[#DEDCD3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {['BANGALORE ATELIER', 'IN-HOUSE FABRICATION', 'HAND FINISHING'].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2"
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '10px',
                  letterSpacing: '0.16em',
                  color: '#8C8C87',
                }}
              >
                <span className="w-1 h-1 rounded-full bg-[#0A0A09]/35" />
                {tag}
              </span>
            ))}
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: '10px',
              letterSpacing: '0.16em',
              color: '#8C8C87',
            }}
          >
            EST. 2020 · INDIA / GLOBAL
          </div>
        </motion.div>
      </div>
    </section>
  );
}
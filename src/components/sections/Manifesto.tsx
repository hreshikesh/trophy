import { useState } from 'react';
import { motion } from 'framer-motion';
import { C, FONT_BODY, FONT_DISPLAY } from '../shared/constants';
import { Eyebrow } from '../shared/Eyebrow';
import { useInView } from '../shared/hooks';

// Replace this with your real image later
import manifestoImg from '../../assets/about/about.png';

const ease = [0.76, 0, 0.24, 1] as const;

export function Manifesto() {
  const [ref, inView] = useInView({ threshold: 0.25 });
  const [hovered, setHovered] = useState(false);

  // --- Animation Variants ---
  
  // Staggers the entire section's blocks
  const sectionVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
  };

  // Staggers the headline words specifically for a faster sequence
  const headlineVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.05, delayChildren: 0.2 },
    },
  };

  const wordVariants = {
    hidden: { y: '110%', opacity: 0, rotateZ: 2 },
    visible: {
      y: '0%',
      opacity: 1,
      rotateZ: 0,
      transition: { duration: 0.85, ease },
    },
  };

  const fadeUpVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1.2, ease, delay: 0.2 },
    },
  };

  return (
    <section ref={ref} className="relative w-full py-28 md:py-44 px-6 md:px-12 lg:px-16 bg-[#F2F1EC]">
      <motion.div 
        variants={sectionVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-8"
      >
        <motion.div variants={fadeUpVariants} className="lg:col-span-2">
          <Eyebrow dark={false}>MANIFESTO</Eyebrow>
        </motion.div>

        <div className="lg:col-span-10">
          {/* Headline */}
          <motion.h2
            variants={headlineVariants}
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.028em',
              lineHeight: 1.0,
              fontSize: 'clamp(2.4rem, 6.6vw, 5rem)',
              color: C.black,
            }}
            className="flex flex-wrap"
          >
            {'A TROPHY IS NOT AN OBJECT.'.split(' ').map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.28em] pb-[0.1em]">
                <motion.span variants={wordVariants} className="inline-block origin-bottom-left">
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          {/* Intro copy */}
          <motion.div variants={fadeUpVariants} className="mt-14 max-w-3xl">
            <p style={{ fontFamily: FONT_BODY, fontSize: '18px', lineHeight: 1.7, color: '#57564f', fontWeight: 500 }}>
              We thought we should create trophies as precious as your memory — to help
              you cherish that priceless moment for a lifetime, and that which can last
              for eternity. We at 6t9th create 100% creative artwork that will not only
              be unique, but will also last you a lifetime.
            </p>
          </motion.div>

          {/* Image + Why Us / Mission */}
          <div className="mt-24 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Image column */}
            <motion.div variants={fadeUpVariants} className="lg:col-span-5">
              <motion.div
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                className="relative w-full aspect-[4/5] overflow-hidden rounded-sm bg-[#E3E1D8]"
              >
                {/* Image Reveal */}
                <motion.div
                  initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                  animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : { clipPath: 'inset(100% 0% 0% 0%)' }}
                  transition={{ duration: 1.4, delay: 0.4, ease }}
                  className="absolute inset-0 origin-bottom"
                >
                  <motion.img
                    src={manifestoImg}
                    alt="Craftsmanship detail"
                    initial={{ scale: 1.2 }}
                    animate={{ scale: inView ? (hovered ? 1.06 : 1) : 1.2 }}
                    transition={{ duration: 1.2, ease }}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* thin frame */}
                <motion.div
                  className="absolute inset-0 border pointer-events-none"
                  animate={{
                    borderColor: hovered ? 'rgba(10,10,9,0.18)' : 'rgba(10,10,9,0.06)',
                  }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>
            </motion.div>

            {/* Why Us / Mission column */}
            <div className="lg:col-span-7 flex flex-col gap-14 mt-4 lg:mt-0">
              {/* Why Us */}
              <motion.div variants={fadeUpVariants}>
                <div className="flex items-center gap-4 mb-6">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.5 }}
                    className="w-6 h-6 rounded-full border"
                    style={{ borderColor: '#B9B7AD' }}
                  />
                  <h3
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 700,
                      fontSize: '13px',
                      letterSpacing: '0.14em',
                      color: C.black,
                    }}
                  >
                    WHY US
                  </h3>
                </div>
                
                <motion.div 
                  variants={lineVariants} 
                  className="h-px w-full mb-6 origin-left" 
                  style={{ background: '#D4D2C7' }} 
                />
                
                <p
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: '16.5px',
                    lineHeight: 1.75,
                    color: '#57564f',
                    maxWidth: '52ch',
                  }}
                >
                  A trophy is a memorabilia, something you will cherish for a lifetime
                  and maybe tell your future generation about the great moment and
                  relive that time. But, with the market being so crowded with same
                  looking trophies, the precious memory becomes a shared story from
                  many cupboards.
                </p>
              </motion.div>

              {/* Our Mission */}
              <motion.div variants={fadeUpVariants}>
                <div className="flex items-center gap-4 mb-6">
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : { scale: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.7 }}
                    className="w-6 h-6 rounded-full border"
                    style={{ borderColor: '#B9B7AD' }}
                  />
                  <h3
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 700,
                      fontSize: '13px',
                      letterSpacing: '0.14em',
                      color: C.black,
                    }}
                  >
                    OUR MISSION
                  </h3>
                </div>
                
                <motion.div 
                  variants={lineVariants} 
                  className="h-px w-full mb-6 origin-left" 
                  style={{ background: '#D4D2C7' }} 
                />
                
                <p
                  style={{
                    fontFamily: FONT_BODY,
                    fontSize: '16.5px',
                    lineHeight: 1.75,
                    color: '#57564f',
                    maxWidth: '52ch',
                  }}
                >
                  We are on a mission to make a difference the way people see momentous.
                </p>
              </motion.div>
            </div>
            
          </div>
        </div>
      </motion.div>
    </section>
  );
}
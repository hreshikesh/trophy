import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO, scrollToId } from '../shared/constants';
import { MagneticButton } from '../shared/MagneticButton';
import { useInView } from '../shared/hooks';

export function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <section
      ref={ref}
      className="relative w-full bg-[#0A0A09] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 py-28 md:py-36 lg:py-44">
        {/* Top rule */}
        <div
          className="h-px w-full mb-10 md:mb-14 origin-left transition-all duration-1000 ease-out"
          style={{
            background: 'rgba(242,241,236,0.1)',
            transform: inView ? 'scaleX(1)' : 'scaleX(0)',
          }}
        />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Left meta */}
          <div
            className="lg:col-span-3 flex flex-col gap-6 transition-all duration-800"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(16px)',
              transitionDelay: '0.1s',
            }}
          >
            <div
              style={{
                fontFamily: FONT_MONO,
                fontSize: '11px',
                letterSpacing: '0.2em',
                color: C.gold ?? '#CDA352',
              }}
            >
              08 — COMMISSION
            </div>

            <p
              className="max-w-[220px] text-sm leading-relaxed"
              style={{ fontFamily: FONT_BODY, color: '#8C8C87' }}
            >
              Bespoke trophies & awards.
              <br />
              Designed in Bangalore.
              <br />
              Delivered worldwide.
            </p>
          </div>

          {/* Center headline */}
          <div className="lg:col-span-6 text-left lg:text-center">
            <h2
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 0.96,
                fontSize: 'clamp(2.4rem, 6.5vw, 4.8rem)',
                color: C.white,
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(28px)',
                transition: 'all 1s cubic-bezier(0.22,1,0.36,1) 0.15s',
              }}
            >
              WHAT WILL
              <br />
              YOUR MOMENT
              <br />
              <span style={{ color: '#8C8C87' }}>LOOK LIKE?</span>
            </h2>
          </div>

          {/* Right CTA */}
          <div
            className="lg:col-span-3 flex flex-col lg:items-end gap-5 transition-all duration-800"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(16px)',
              transitionDelay: '0.35s',
            }}
          >
            <MagneticButton onClick={() => scrollToId('contact')}>
              START A COMMISSION
            </MagneticButton>

            <button
              type="button"
              onClick={() => scrollToId('work')}
              className="group inline-flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#8C8C87] hover:text-white transition-colors"
              style={{ fontFamily: FONT_MONO }}
            >
              VIEW SELECTED WORK
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-14 md:mt-20 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-white/[0.08] transition-all duration-1000"
          style={{
            opacity: inView ? 1 : 0,
            transitionDelay: '0.5s',
          }}
        >
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {['BESPOKE ONLY', 'HAND FINISHED', 'GLOBAL DELIVERY'].map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: '10px',
                  letterSpacing: '0.16em',
                  color: '#57564f',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            style={{
              fontFamily: FONT_MONO,
              fontSize: '10px',
              letterSpacing: '0.16em',
              color: '#57564f',
            }}
          >
            SANGEETH SAMUEL DESIGN
          </div>
        </div>
      </div>
    </section>
  );
}
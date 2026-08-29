import { C, FONT_DISPLAY, scrollToId } from '../shared/constants';
import { MagneticButton } from '../shared/MagneticButton';
import { TrophyMark } from '../shared/TrophyMark';
import { useInView } from '../shared/hooks';

export function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  return (
    <section ref={ref} className="relative w-full py-32 md:py-48 px-6 md:px-12 lg:px-16 overflow-hidden bg-[#0A0A09]">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ width: 'min(65vw, 360px)', opacity: inView ? 0.45 : 0, transition: 'opacity 1.6s ease' }}
      >
        <TrophyMark className="w-full h-auto" />
      </div>
      <div className="relative max-w-4xl mx-auto text-center">
        <h2
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.03em',
            lineHeight: 1.0,
            fontSize: 'clamp(2.4rem, 7.2vw, 5.4rem)',
            color: C.white,
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 1s cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          WHAT WILL YOUR MOMENT LOOK LIKE?
        </h2>
        <div className="mt-12 flex justify-center" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.4s' }}>
          <MagneticButton onClick={() => scrollToId('contact')}>START A COMMISSION</MagneticButton>
        </div>
      </div>
    </section>
  );
}
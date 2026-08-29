import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { Eyebrow } from '../shared/Eyebrow';
import { useInView } from '../shared/hooks';

export function Founder() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section id="founder" ref={ref} className="relative w-full py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#0A0A09]">
      <ChapterMark index={6} total={8} label="FOUNDER" className="top-8 right-6 md:right-12 lg:right-16" />
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-20 items-center">
        <div>
          <Eyebrow>THE MIND BEHIND THE OBJECT</Eyebrow>
          <h2
            className="mt-6"
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.94,
              fontSize: 'clamp(2.4rem, 6vw, 4.6rem)',
              color: C.white,
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.8s ease',
            }}
          >
            SANGEETH SAMUEL
          </h2>
          <div style={{ fontFamily: FONT_MONO, fontSize: '12px', letterSpacing: '0.16em', color: C.grey, marginTop: '12px' }}>
            FOUNDER & PRINCIPAL DESIGNER
          </div>

          <div
            className="mt-10 max-w-lg flex flex-col gap-6"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.8s ease 0.2s',
            }}
          >
            <p style={{ fontFamily: FONT_BODY, fontSize: '16px', lineHeight: 1.75, color: C.grey }}>
              Founded in 2020 out of Bangalore, Sangeeth Samuel set out to redefine the award industry. Frustrated by off-the-shelf catalog
              trophies, he envisioned trophies as physical art objects—sculptural milestones crafted specifically for the champion standing on
              the podium.
            </p>
            <blockquote
              style={{
                fontFamily: FONT_DISPLAY,
                fontWeight: 700,
                fontSize: '1.5rem',
                lineHeight: 1.35,
                color: C.white,
                letterSpacing: '-0.01em',
                borderLeft: `2px solid ${C.grey}`,
                paddingLeft: '24px',
              }}
            >
              "A trophy isn't something you set on a shelf and forget — it's a piece of sculpture worth stopping for."
            </blockquote>
          </div>
        </div>

        <div
          className="relative aspect-[4/5] w-full max-w-md mx-auto lg:mx-0 lg:ml-auto overflow-hidden border border-[#2b2b27] bg-[#151513]"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.9s ease 0.15s',
          }}
        >
          <img
            src="/owner.png"
            alt="Sangeeth Samuel Founder Portrait"
            loading="lazy"
            className="w-full h-full object-cover filter contrast-[1.05]"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://www.sangeethsamueldesign.com/images/sangeeth.jpg';
            }}
          />
        </div>
      </div>
    </section>
  );
}
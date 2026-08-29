import { C, FONT_BODY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { SectionHeader } from '../shared/SectionHeader';
import { useInView } from '../shared/hooks';

const STUDIO_VALUES = [
  { title: 'RESPECT', body: 'Every client, partner, and craftsman is treated with absolute professional regard.' },
  { title: 'SERVICE', body: 'The object exists to honor the winner\'s moment — engineered with purpose, not shortcuts.' },
  { title: 'COURAGE', body: 'Exploring audacious forms and raw material honesty over generic safety.' },
];

export function Studio() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section id="studio" ref={ref} className="relative w-full py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#F2F1EC]">
      <ChapterMark index={8} total={8} label="STUDIO" dark={false} className="top-8 right-6 md:right-12 lg:right-16" />
      <div className="max-w-[1440px] mx-auto">
        <SectionHeader
          eyebrow="DESIGNING FOR THE MOMENT"
          title="OUR BANGALORE WORKSHOP"
          description="Sangeeth Samuel Design operates out of its own dedicated facility in Bangalore, maintaining complete hands-on control over design, prototyping, metal fabrication, and final hand-finishing."
          dark={false}
          inView={inView}
        />

        <div className="mt-16 md:mt-20 grid md:grid-cols-3 gap-8 md:gap-12">
          {STUDIO_VALUES.map((v, i) => (
            <div
              key={v.title}
              className="pt-8 border-t border-[#dedcd3]"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'translateY(0)' : 'translateY(16px)',
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ fontFamily: FONT_MONO, fontSize: '12px', letterSpacing: '0.16em', color: C.grey }}>
                0{i + 1} — {v.title}
              </div>
              <p className="mt-4 text-base" style={{ fontFamily: FONT_BODY, lineHeight: 1.7, color: '#3a3a37' }}>
                {v.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
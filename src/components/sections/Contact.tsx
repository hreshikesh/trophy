import { Mail, MapPin, Phone } from 'lucide-react';
import { C, FONT_BODY, FONT_DISPLAY, FONT_MONO } from '../shared/constants';
import { ChapterMark } from '../shared/ChapterMark';
import { MagneticButton } from '../shared/MagneticButton';
import { useInView } from '../shared/hooks';

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'EMAIL',
    value: 'info@6t9th.com',
    href: 'mailto:info@6t9th.com',
  },
  {
    icon: Phone,
    label: 'PHONE',
    value: '+91 88849 06969 / +91 77955 26969',
    href: 'tel:+918884906969',
  },
  {
    icon: MapPin,
    label: 'STUDIO WORKSHOP',
    value: 'No 3/1, Krishnareddy Industrial Area,\nDooravani Nagar, Vijinapura, Bangalore, India',
    href: null,
  },
];

export function Contact() {
  const [ref, inView] = useInView({ threshold: 0.2 });
  return (
    <section id="contact" ref={ref} className="relative w-full py-24 md:py-36 px-6 md:px-12 lg:px-16 bg-[#F2F1EC]">
      <ChapterMark index={8} total={8} label="CONTACT" dark={false} className="top-8 right-6 md:right-12 lg:right-16" />
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-[1.2fr_0.8fr] gap-16 lg:gap-20">
        <div>
          <h2
            style={{
              fontFamily: FONT_DISPLAY,
              fontWeight: 900,
              letterSpacing: '-0.03em',
              lineHeight: 0.96,
              fontSize: 'clamp(2.4rem, 6.4vw, 4.8rem)',
              color: C.black,
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(20px)',
              transition: 'all 0.9s ease',
            }}
          >
            LET'S CREATE SOMETHING WORTH REMEMBERING.
          </h2>
          <div className="mt-12">
            <MagneticButton dark={false} onClick={() => (window.location.href = 'mailto:info@6t9th.com')}>
              START A PROJECT
            </MagneticButton>
          </div>
        </div>

        <div className="flex flex-col gap-10" style={{ opacity: inView ? 1 : 0, transition: 'opacity 1s ease 0.3s' }}>
          {CONTACT_ITEMS.map((item) => {
            const Icon = item.icon;
            const content = (
              <div className="flex items-start gap-4">
                <Icon size={18} className="mt-1 shrink-0" color={C.grey} />
                <div>
                  <div style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}>{item.label}</div>
                  <div
                    className="mt-1 whitespace-pre-line"
                    style={{ fontFamily: FONT_BODY, fontSize: '16px', color: C.black, fontWeight: 500, lineHeight: 1.55 }}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="group hover:opacity-70 transition-opacity">
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
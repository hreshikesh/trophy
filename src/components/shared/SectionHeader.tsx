import { C, FONT_DISPLAY } from './constants';
import { Eyebrow } from './Eyebrow';

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: 'left' | 'center';
  inView?: boolean;
  maxWidth?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  dark = true,
  align = 'left',
  inView = true,
  maxWidth = 'max-w-2xl',
}: Props) {
  const isCenter = align === 'center';
  return (
    <div className={`${isCenter ? 'text-center mx-auto' : ''} ${maxWidth}`}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className="mt-6"
        style={{
          fontFamily: FONT_DISPLAY,
          fontWeight: 900,
          letterSpacing: '-0.028em',
          lineHeight: 0.96,
          fontSize: 'clamp(2.2rem, 5.6vw, 4.4rem)',
          color: dark ? C.white : C.black,
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-6 ${isCenter ? 'mx-auto' : ''} max-w-xl`}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '16px',
            lineHeight: 1.7,
            color: dark ? C.grey : '#57564f',
            opacity: inView ? 1 : 0,
            transition: 'opacity 0.8s ease 0.3s',
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
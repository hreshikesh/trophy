import { C, FONT_MONO } from './constants';

interface Props {
  children: React.ReactNode;
  dark?: boolean;
}

export function Eyebrow({ children, dark = true }: Props) {
  return (
    <div
      className="inline-flex items-center gap-3"
      style={{
        fontFamily: FONT_MONO,
        fontSize: '11px',
        letterSpacing: '0.18em',
        color: dark ? C.grey : '#6b6b67',
        textTransform: 'uppercase',
      }}
    >
      <span className="w-6 h-[1px] bg-current opacity-40" />
      {children}
    </div>
  );
}
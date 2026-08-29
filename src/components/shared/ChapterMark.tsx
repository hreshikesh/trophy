import { FONT_MONO } from './constants';

interface Props {
  index: number;
  total?: number;
  label: string;
  dark?: boolean;
  className?: string;
}

export function ChapterMark({ index, total = 8, label, dark = true, className = '' }: Props) {
  return (
    <div
      className={`absolute z-10 ${className}`}
      style={{
        fontFamily: FONT_MONO,
        fontSize: '10.5px',
        letterSpacing: '0.16em',
        color: dark ? '#6b6b67' : '#9a9a95',
      }}
    >
      {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')} — {label}
    </div>
  );
}
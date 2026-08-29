import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { C, FONT_MONO } from './constants';
import { useIsDesktopPointer } from './hooks';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  dark?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export function MagneticButton({ children, onClick, dark = true, className = '', style = {} }: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const isDesktop = useIsDesktopPointer();
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!isDesktop || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setPos({ x: x * 0.25, y: y * 0.35 });
  };
  const onLeave = () => setPos({ x: 0, y: 0 });

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      data-cursor="action"
      className={`group inline-flex items-center gap-3 ${className}`}
      style={{
        transform: `translate(${pos.x}px, ${pos.y}px)`,
        transition: 'transform 0.25s cubic-bezier(0.22,1,0.36,1)',
        fontFamily: FONT_MONO,
        fontSize: '11.5px',
        letterSpacing: '0.14em',
        color: dark ? C.white : C.black,
        border: `1px solid ${dark ? '#3a3a36' : '#c9c7bc'}`,
        borderRadius: '999px',
        padding: '16px 28px',
        background: 'transparent',
        cursor: 'pointer',
        ...style,
      }}
    >
      {children}
      <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
    </button>
  );
}
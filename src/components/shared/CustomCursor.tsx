import { useEffect, useRef, useState } from 'react';
import { C, FONT_MONO } from './constants';
import { useIsDesktopPointer } from './hooks';

export function CustomCursor() {
  const isDesktop = useIsDesktopPointer();
  const dotRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isDesktop) return;
    const move = (e: MouseEvent) => {
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
      const target = e.target as HTMLElement;
      const el = target?.closest && (target.closest('[data-cursor]') as HTMLElement);
      setLabel(el ? el.getAttribute('data-cursor') || '' : '');
    };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.documentElement.removeEventListener('mouseleave', leave);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 z-[200] pointer-events-none"
      style={{
        transition: 'opacity 0.2s ease',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        style={{
          transform: 'translate(-50%,-50%)',
          width: label ? '68px' : '7px',
          height: label ? '68px' : '7px',
          borderRadius: '999px',
          border: label ? `1px solid ${C.white}` : 'none',
          background: label ? 'rgba(10,10,9,0.45)' : C.white,
          backdropFilter: label ? 'blur(4px)' : 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'width 0.25s cubic-bezier(0.22,1,0.36,1), height 0.25s cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: FONT_MONO,
              fontSize: '9px',
              letterSpacing: '0.14em',
              color: C.white,
              textTransform: 'uppercase',
            }}
          >
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
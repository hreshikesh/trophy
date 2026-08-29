import { Award } from 'lucide-react';
import { C, FONT_DISPLAY, FONT_MONO, NAV_LINKS, scrollToId } from '../shared/constants';

export function Footer() {
  return (
    <footer className="w-full px-6 md:px-12 lg:px-16 py-20 bg-[#0A0A09]">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-3 gap-12 md:gap-8 items-start">
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 900,
            letterSpacing: '-0.02em',
            lineHeight: 0.95,
            fontSize: '1.7rem',
            color: C.white,
          }}
        >
          SANGEETH
          <br />
          SAMUEL
          <br />
          DESIGN
        </div>

        <nav
          className="flex flex-wrap gap-x-8 gap-y-3 md:justify-center"
          style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}
        >
          {NAV_LINKS.map((l) => (
            <button key={l.label} onClick={() => scrollToId(l.href.slice(1))} className="hover:text-[#F2F1EC] transition-colors">
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex gap-6 md:justify-end">
          <a
            href="https://www.instagram.com/the6t9th/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="hover:opacity-70 transition-opacity text-[#8C8C87]"
          >
            <Award size={18} />
          </a>
        </div>
      </div>
      <div
        className="max-w-[1440px] mx-auto mt-16 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4"
        style={{ borderTop: `1px solid ${C.line}`, fontFamily: FONT_MONO, fontSize: '10.5px', letterSpacing: '0.12em', color: '#5c5c58' }}
      >
        <div>© 2026 SANGEETH SAMUEL DESIGN. ALL RIGHTS RESERVED.</div>
        <div>WE DESIGN WHAT VICTORY LOOKS LIKE.</div>
      </div>
    </footer>
  );
}
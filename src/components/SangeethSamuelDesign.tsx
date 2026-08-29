import { useCallback, useEffect, useState } from 'react';
import { C, FONT_IMPORT } from './shared/constants';
import { CustomCursor } from './shared/CustomCursor';
import { Footer } from './layout/Footer';
import { Navbar } from './layout/Navbar';
import { Preloader } from './layout/Preloader';
import { Brands } from './sections/Brands';
import { Contact } from './sections/Contact';
import { FinalCTA } from './sections/FinalCTA';
import { Founder } from './sections/Founder';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { Process } from './sections/Process';
import { Studio } from './sections/Studio';
import { TrophyArchive } from './sections/TrophyArchive';
import { TrophyGame } from './sections/TrophyGame';

export default function SangeethSamuelDesign() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = loading || menuOpen ? 'hidden' : 'auto';
  }, [loading, menuOpen]);

  const handleDone = useCallback(() => setLoading(false), []);

  return (
    <div style={{ background: C.black }} className="text-white min-h-screen selection:bg-[#F2F1EC] selection:text-[#0A0A09]">
      <style>{`${FONT_IMPORT}
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        a:focus-visible, button:focus-visible {
          outline: 1px solid #F2F1EC;
          outline-offset: 3px;
        }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          * {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
          }
        }
      `}</style>

      {loading && <Preloader onDone={handleDone} />}
      <CustomCursor />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero />
        <Manifesto />
        <Brands />
        <TrophyArchive />
        <Process />
        <Founder />
        <TrophyGame />
        <Studio />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
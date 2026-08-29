import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { C, FONT_DISPLAY, FONT_MONO, NAV_LINKS, scrollToId } from '../shared/constants';

// Import your new logo
import logoImg from '../../assets/logo/logo.webp';

interface Props {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

// Custom easing for that "awwwards" premium feel
const premiumEase = [0.76, 0, 0.24, 1];

export function Navbar({ menuOpen, setMenuOpen }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const textColor = '#F2F1EC';

  // Animation variants for staggered desktop nav links
  const desktopNavVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const desktopItemVariants = {
    hidden: { y: -20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: premiumEase } }
  };

  // Animation variants for mobile menu links
  const mobileMenuVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.1 }
    },
    exit: {
      opacity: 0,
      transition: { staggerChildren: 0.05, staggerDirection: -1 }
    }
  };

  const mobileItemVariants = {
    hidden: { y: 40, opacity: 0, rotateX: -15 },
    show: { y: 0, opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: premiumEase } },
    exit: { y: 20, opacity: 0, transition: { duration: 0.4, ease: premiumEase } }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: premiumEase }}
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 lg:px-16"
        style={{
          paddingTop: scrolled ? '12px' : '20px',
          paddingBottom: scrolled ? '12px' : '20px',
          background: scrolled && !menuOpen ? 'rgba(10,10,9,0.88)' : 'transparent',
          backdropFilter: scrolled && !menuOpen ? 'blur(14px)' : 'none',
          borderBottom: scrolled && !menuOpen ? `1px solid ${C.line}` : '1px solid transparent',
          transition: 'padding 0.4s ease, background 0.4s ease, border-color 0.4s ease',
        }}
      >
        <div className="flex items-center justify-between w-full mx-auto">
          
          {/* LOGO: Controlled size wrapper so it looks big and bold without bloating navbar height */}
          <motion.button
            onClick={() => scrollToId('home')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 0.2, ease: premiumEase }}
            className="flex items-center justify-center origin-left relative overflow-hidden py-1"
          >
            <img 
              src={logoImg} 
              alt="Sangeeth Samuel Design" 
              className="h-14 md:h-20 w-auto object-contain mix-blend-lighten block transition-all duration-300" 
            />
          </motion.button>

          {/* DESKTOP NAV */}
          <motion.nav 
            variants={desktopNavVariants}
            initial="hidden"
            animate="show"
            className="hidden md:flex items-center gap-10"
          >
            {NAV_LINKS.map((l) => (
              <motion.button
                key={l.label}
                variants={desktopItemVariants}
                onClick={() => scrollToId(l.href.slice(1))}
                className="group relative"
                style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.16em', color: textColor }}
              >
                {l.label}
                <span 
                  className="absolute left-0 -bottom-1 h-[1px] w-0 group-hover:w-full transition-all duration-500 ease-out" 
                  style={{ background: textColor }} 
                />
              </motion.button>
            ))}
          </motion.nav>

          {/* MOBILE MENU TOGGLE */}
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: premiumEase }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 md:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((v) => !v)}
            style={{ color: textColor }}
          >
            <AnimatePresence mode="wait">
              {menuOpen ? (
                <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <X size={26} />
                </motion.div>
              ) : (
                <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.3 }}>
                  <Menu size={26} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.header>

      {/* FULLSCREEN MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.8, ease: premiumEase }}
            className="fixed inset-0 z-40 flex flex-col justify-center px-8 md:px-20 bg-[#0A0A09]"
          >
            <motion.nav 
              variants={mobileMenuVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="flex flex-col gap-4 max-w-[1440px] w-full mx-auto"
            >
              {NAV_LINKS.map((l) => (
                <div key={l.label} className="overflow-hidden">
                  <motion.button
                    variants={mobileItemVariants}
                    onClick={() => {
                      setMenuOpen(false);
                      setTimeout(() => scrollToId(l.href.slice(1)), 600);
                    }}
                    className="text-left text-[#F2F1EC] hover:text-[#8C8C87] transition-colors origin-left"
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontWeight: 900,
                      letterSpacing: '-0.02em',
                      fontSize: 'clamp(2.4rem, 7vw, 4.8rem)',
                      lineHeight: 1.05,
                    }}
                    whileHover={{ x: 10, transition: { duration: 0.3 } }}
                  >
                    {l.label}
                  </motion.button>
                </div>
              ))}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.4, duration: 0.6, ease: premiumEase }}
              className="absolute bottom-10 left-8 md:left-20 flex gap-8"
              style={{ fontFamily: FONT_MONO, fontSize: '11px', letterSpacing: '0.14em', color: C.grey }}
            >
              <a href="https://www.instagram.com/the6t9th/" target="_blank" rel="noreferrer" className="hover:text-[#F2F1EC] transition-colors">
                INSTAGRAM
              </a>
              <a
                href="https://www.facebook.com/pages/category/Product-Service/6T9th-102211121649149/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#F2F1EC] transition-colors"
              >
                FACEBOOK
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
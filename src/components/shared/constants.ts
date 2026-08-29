export const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,500;0,700;0,900;1,900&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');`;

export const C = {
  black: '#0A0A09',
  white: '#F2F1EC',
  grey: '#8C8C87',
  metal: '#C9C7BC',
  champagne: '#D6D2C4',
  line: '#232320',
  lineLight: '#DEDCD3',
  gold: '#CDA352',
} as const;

export const FONT_DISPLAY = "'Archivo', sans-serif";
export const FONT_BODY = "'Inter', sans-serif";
export const FONT_MONO = "'JetBrains Mono', monospace";

export const NAV_LINKS = [
  { label: 'WORK', href: '#work' },
  { label: 'PROCESS', href: '#process' },
  { label: 'FOUNDER', href: '#founder' },
  { label: 'GAME', href: '#game' },
  { label: 'STUDIO', href: '#studio' },
  { label: 'CONTACT', href: '#contact' },
];

// Layout constants for consistency
export const LAYOUT = {
  maxWidth: 'max-w-[1440px]',
  sectionPadding: 'py-24 md:py-40',
  sectionPaddingSm: 'py-20 md:py-28',
  containerPadding: 'px-6 md:px-12 lg:px-16',
  gap: 'gap-12 md:gap-20',
} as const;

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 84;
  window.scrollTo({ top: y, behavior: 'smooth' });
}
export const ACCENT = '#ff5a3c';
export const HERO = '#0d2226';
export const HERO_INK = '#eef6f4';

export const STAT_C = { str: '#ff5a3c', int: '#3d9bff', vit: '#1fbf86', lks: '#e5a900', dis: '#a970ff', easy: '#1fbf86', med: '#f0a400', hard: '#ef4444' };

const light = { bg: '#eef2f1', panel: '#ffffff', panel2: '#f5f8f7', ink: '#0e1d1c', mut: '#566c69', line: '#d7e2df', cell: '#e2eae8' };
const dark = { bg: '#081315', panel: '#0f1f22', panel2: '#142a2e', ink: '#e7f0ee', mut: '#8aa29f', line: '#1f3a3d', cell: '#17302f' };

export const palette = (isDark) => ({ ...(isDark ? dark : light), dark: isDark, acc: ACCENT, ...STAT_C });

export const F = {
  disp: 'ChakraPetch_700Bold',
  dispSemi: 'ChakraPetch_600SemiBold',
  body: 'Barlow_400Regular',
  bodyMed: 'Barlow_500Medium',
  bodySemi: 'Barlow_600SemiBold',
  bodyBold: 'Barlow_700Bold',
};

// Spacing scale: use these everywhere so gaps stay consistent.
export const SP = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 28 };
export const R = 20;

// Mix a hex colour with another at a ratio (0..1 of the first colour).
export function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v * t + y[i] * (1 - t)).toString(16).padStart(2, '0')).join('');
}

export type ThemePaletteId =
  | 'masala-blue'
  | 'salted-gold'
  | 'cream-green'
  | 'tomato-red'
  | 'chilli-amber'
  | 'limon-emerald'
  | 'sizzlin-plum'
  | 'fiery-crimson'
  | 'wafer-cobalt'
  | 'stax-emerald'
  | 'stax-cheddar';

export interface FlavorThemeTokens {
  id: ThemePaletteId;
  label: string;
  stageBg: string;
  stageBgSecondary: string;
  ambientGlow: string;
  rimLightCool: string;
  rimLightWarm: string;
  accentPrimary: string;
  accentSecondary: string;
  foreground: string;
  foregroundMuted: string;
  surface: string;
  surfaceBorder: string;
  particleColors: [string, string, string];
  backFoilColor: string;
}

export const FLAVOR_THEMES: Record<ThemePaletteId, FlavorThemeTokens> = {
  'masala-blue': {
    id: 'masala-blue',
    label: 'Masala Blue & Ember',
    stageBg: '#060509',
    stageBgSecondary: '#0c162b',
    ambientGlow: '#e87a1e',
    rimLightCool: '#1a8fe3',
    rimLightWarm: '#ff7b1c',
    accentPrimary: '#f59e0b',
    accentSecondary: '#38bdf8',
    foreground: '#f7f5f0',
    foregroundMuted: '#b8c0cf',
    surface: 'rgba(11, 18, 34, 0.78)',
    surfaceBorder: 'rgba(56, 189, 248, 0.32)',
    particleColors: ['#f59e0b', '#e11d48', '#fbbf24'],
    backFoilColor: '#121a2e',
  },
  'salted-gold': {
    id: 'salted-gold',
    label: 'Sunflower Gold & Sea Salt',
    stageBg: '#0b0904',
    stageBgSecondary: '#231b06',
    ambientGlow: '#eab308',
    rimLightCool: '#fef08a',
    rimLightWarm: '#d97706',
    accentPrimary: '#facc15',
    accentSecondary: '#fde68a',
    foreground: '#fbf9f3',
    foregroundMuted: '#d6ceb8',
    surface: 'rgba(30, 24, 7, 0.78)',
    surfaceBorder: 'rgba(250, 204, 21, 0.35)',
    particleColors: ['#facc15', '#fef08a', '#f59e0b'],
    backFoilColor: '#2a2107',
  },
  'cream-green': {
    id: 'cream-green',
    label: 'Meadow Herb & Ivory Cream',
    stageBg: '#040a06',
    stageBgSecondary: '#0b2214',
    ambientGlow: '#22c55e',
    rimLightCool: '#86efac',
    rimLightWarm: '#16a34a',
    accentPrimary: '#4ade80',
    accentSecondary: '#bbf7d0',
    foreground: '#f4fbf6',
    foregroundMuted: '#b7d0be',
    surface: 'rgba(9, 26, 15, 0.78)',
    surfaceBorder: 'rgba(74, 222, 128, 0.34)',
    particleColors: ['#4ade80', '#dcfce7', '#16a34a'],
    backFoilColor: '#0c2414',
  },
  'tomato-red': {
    id: 'tomato-red',
    label: 'Spanish Tomato & Burgundy',
    stageBg: '#0a0405',
    stageBgSecondary: '#26080e',
    ambientGlow: '#ef4444',
    rimLightCool: '#fda4af',
    rimLightWarm: '#dc2626',
    accentPrimary: '#f87171',
    accentSecondary: '#fb923c',
    foreground: '#fdf6f6',
    foregroundMuted: '#d4b8ba',
    surface: 'rgba(34, 8, 13, 0.78)',
    surfaceBorder: 'rgba(248, 113, 113, 0.34)',
    particleColors: ['#ef4444', '#f97316', '#fecaca'],
    backFoilColor: '#29090e',
  },
  'chilli-amber': {
    id: 'chilli-amber',
    label: 'West Indies Ember & Chilli',
    stageBg: '#0b0503',
    stageBgSecondary: '#281106',
    ambientGlow: '#f97316',
    rimLightCool: '#fdba74',
    rimLightWarm: '#ea580c',
    accentPrimary: '#fb923c',
    accentSecondary: '#facc15',
    foreground: '#fdf7f3',
    foregroundMuted: '#d6bfb3',
    surface: 'rgba(36, 15, 6, 0.78)',
    surfaceBorder: 'rgba(251, 146, 60, 0.36)',
    particleColors: ['#f97316', '#ef4444', '#fde047'],
    backFoilColor: '#2c1205',
  },
  'limon-emerald': {
    id: 'limon-emerald',
    label: 'Chile Limón & Zesty Lime',
    stageBg: '#030906',
    stageBgSecondary: '#072417',
    ambientGlow: '#10b981',
    rimLightCool: '#a3e635',
    rimLightWarm: '#059669',
    accentPrimary: '#34d399',
    accentSecondary: '#bef264',
    foreground: '#f3fbf7',
    foregroundMuted: '#b3cfc2',
    surface: 'rgba(6, 28, 18, 0.78)',
    surfaceBorder: 'rgba(52, 211, 153, 0.35)',
    particleColors: ['#a3e635', '#10b981', '#ef4444'],
    backFoilColor: '#072215',
  },
  'sizzlin-plum': {
    id: 'sizzlin-plum',
    label: "Sizzlin' Plum & Flame",
    stageBg: '#09040a',
    stageBgSecondary: '#220a26',
    ambientGlow: '#c026d3',
    rimLightCool: '#e879f9',
    rimLightWarm: '#f97316',
    accentPrimary: '#e879f9',
    accentSecondary: '#fb923c',
    foreground: '#fcf5fd',
    foregroundMuted: '#cfb6d2',
    surface: 'rgba(31, 9, 34, 0.78)',
    surfaceBorder: 'rgba(232, 121, 249, 0.34)',
    particleColors: ['#e879f9', '#f97316', '#ef4444'],
    backFoilColor: '#240b28',
  },
  'fiery-crimson': {
    id: 'fiery-crimson',
    label: 'Asian Fiery Chilli & Ochre',
    stageBg: '#0b0404',
    stageBgSecondary: '#2a0909',
    ambientGlow: '#dc2626',
    rimLightCool: '#fbbf24',
    rimLightWarm: '#ef4444',
    accentPrimary: '#f87171',
    accentSecondary: '#fbbf24',
    foreground: '#fdf5f5',
    foregroundMuted: '#d6baba',
    surface: 'rgba(36, 9, 9, 0.78)',
    surfaceBorder: 'rgba(248, 113, 113, 0.35)',
    particleColors: ['#ef4444', '#fbbf24', '#fb923c'],
    backFoilColor: '#2b0909',
  },
  'wafer-cobalt': {
    id: 'wafer-cobalt',
    label: 'Wafer Cobalt & Cracked Pepper',
    stageBg: '#04070d',
    stageBgSecondary: '#0a1b36',
    ambientGlow: '#2563eb',
    rimLightCool: '#60a5fa',
    rimLightWarm: '#e2e8f0',
    accentPrimary: '#60a5fa',
    accentSecondary: '#cbd5e1',
    foreground: '#f5f8fd',
    foregroundMuted: '#b7c4d9',
    surface: 'rgba(9, 22, 46, 0.78)',
    surfaceBorder: 'rgba(96, 165, 250, 0.35)',
    particleColors: ['#60a5fa', '#e2e8f0', '#93c5fd'],
    backFoilColor: '#091a38',
  },
  'stax-emerald': {
    id: 'stax-emerald',
    label: 'Stax Emerald Canister',
    stageBg: '#030a06',
    stageBgSecondary: '#082616',
    ambientGlow: '#16a34a',
    rimLightCool: '#4ade80',
    rimLightWarm: '#facc15',
    accentPrimary: '#4ade80',
    accentSecondary: '#facc15',
    foreground: '#f4fbf7',
    foregroundMuted: '#b5d1bf',
    surface: 'rgba(7, 29, 17, 0.78)',
    surfaceBorder: 'rgba(74, 222, 128, 0.34)',
    particleColors: ['#4ade80', '#facc15', '#bbf7d0'],
    backFoilColor: '#0b2b18',
  },
  'stax-cheddar': {
    id: 'stax-cheddar',
    label: 'Stax Cheddar Gold Canister',
    stageBg: '#0c0703',
    stageBgSecondary: '#2a1806',
    ambientGlow: '#f59e0b',
    rimLightCool: '#fde047',
    rimLightWarm: '#ea580c',
    accentPrimary: '#fbbf24',
    accentSecondary: '#fb923c',
    foreground: '#fdf9f2',
    foregroundMuted: '#d6c6b0',
    surface: 'rgba(35, 20, 6, 0.78)',
    surfaceBorder: 'rgba(251, 191, 36, 0.36)',
    particleColors: ['#fbbf24', '#fb923c', '#fef08a'],
    backFoilColor: '#2c1805',
  },
};

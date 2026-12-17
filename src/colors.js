// src/colors.js
// ライト／ダークの色。コンポーネントからは CSS 変数（var(--text) など）で参照する。
export const palettes = {
  dark: {
    bg: '#1c2633',
    'header-bg': 'rgba(28, 38, 51, 0.85)',
    surface: 'rgba(255, 255, 255, 0.045)',
    'surface-strong': '#253244',
    border: 'rgba(255, 255, 255, 0.1)',
    'border-strong': 'rgba(255, 255, 255, 0.2)',
    text: '#e8edf2',
    'text-muted': '#b0bbc8',
    'text-subtle': '#8f9cac',
    accent: '#7ab8e0',
    'accent-hover': '#95c7e8',
    'accent-soft': 'rgba(122, 184, 224, 0.12)',
    'accent-border': 'rgba(122, 184, 224, 0.4)',
    'on-accent': '#142231',
    shadow: 'rgba(0, 0, 0, 0.35)',
    scrollbar: '#3d4b5d',
  },
  light: {
    bg: '#f4f6f9',
    'header-bg': 'rgba(255, 255, 255, 0.88)',
    surface: '#ffffff',
    'surface-strong': '#ffffff',
    border: 'rgba(20, 35, 55, 0.1)',
    'border-strong': 'rgba(20, 35, 55, 0.22)',
    text: '#1d2733',
    'text-muted': '#475566',
    'text-subtle': '#627083',
    accent: '#2a75ad',
    'accent-hover': '#215f8e',
    'accent-soft': 'rgba(42, 117, 173, 0.08)',
    'accent-border': 'rgba(42, 117, 173, 0.35)',
    'on-accent': '#ffffff',
    shadow: 'rgba(20, 35, 55, 0.12)',
    scrollbar: '#c3ccd6',
  },
};

// ヒーロー（夜景写真の上）はどちらのモードでも暗いままにする
export const hero = {
  text: '#ffffff',
  muted: 'rgba(255, 255, 255, 0.78)',
  accent: '#8cc8ec',
};

export const cssVariables = (mode) =>
  Object.fromEntries(Object.entries(palettes[mode]).map(([k, v]) => [`--${k}`, v]));

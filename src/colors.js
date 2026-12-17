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
  // ライトは紙と墨。色のアクセントは使わず、強調は太さと下線で表す
  light: {
    bg: '#f6f3ee',
    'header-bg': 'rgba(246, 243, 238, 0.9)',
    surface: '#fcfaf7',
    'surface-strong': '#fcfaf7',
    border: 'rgba(40, 33, 25, 0.12)',
    'border-strong': 'rgba(40, 33, 25, 0.25)',
    text: '#24211d',
    'text-muted': '#55504a',
    'text-subtle': '#77716a',
    accent: '#24211d',
    'accent-hover': '#3d3934',
    'accent-soft': 'rgba(40, 33, 25, 0.05)',
    'accent-border': 'rgba(40, 33, 25, 0.3)',
    'on-accent': '#f6f3ee',
    shadow: 'rgba(40, 33, 25, 0.08)',
    scrollbar: '#cfc8bd',
  },
};

// ヒーロー（夜景写真の上）はどちらのモードでも暗いままにする
export const hero = {
  text: '#ffffff',
  muted: 'rgba(255, 255, 255, 0.78)',
  accent: '#eadfcd',
};

export const cssVariables = (mode) =>
  Object.fromEntries(Object.entries(palettes[mode]).map(([k, v]) => [`--${k}`, v]));

import { createTheme, responsiveFontSizes } from '@mui/material/styles';
import { palettes } from './colors';

const getTheme = (mode) => {
  const c = palettes[mode];
  // 見出しの大きさを画面幅に合わせて自動で調整する
  return responsiveFontSizes(createTheme({
  palette: {
    mode,
    primary: {
      main: c.accent,
      dark: c['accent-hover'],
      contrastText: c['on-accent'],
    },
    background: {
      default: c.bg,
      paper: c['surface-strong'],
    },
    text: {
      primary: c.text,
      secondary: c['text-muted'],
      disabled: c['text-subtle'],
    },
    divider: c.border,
  },
  // 角の丸みを控えめに（sx の borderRadius: 4 が 16px → 10px になる）
  shape: { borderRadius: 2.5 },
  typography: {
    fontFamily: '"Inter", "Noto Sans JP", sans-serif',
    h1: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 700,
      fontSize: '2.25rem',
      '@media (min-width:600px)': {
        fontSize: '3.5rem',
      },
    },
    h2: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      fontSize: '1.85rem',
      '@media (min-width:600px)': {
        fontSize: '2.35rem',
      },
    },
    h3: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      fontSize: '1.75rem',
      '@media (min-width:600px)': {
        fontSize: '2.25rem',
      },
    },
    h4: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      fontSize: '1.3rem',
    },
    h5: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      fontSize: '1.25rem',
    },
    h6: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      fontSize: '1.1rem',
    },
    button: {
      fontFamily: '"Inter", "Noto Sans JP", sans-serif',
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
          boxShadow: 'none',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: 'none',
          },
        },
        contained: {
          background: 'var(--accent-fill)',
          color: 'var(--on-accent)',
          '&:hover': {
            background: 'var(--accent-hover)',
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backdropFilter: 'blur(10px)',
          borderRadius: 10,
          backgroundImage: 'none',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'var(--header-bg)',
          backdropFilter: 'blur(12px)',
          boxShadow: 'none',
          borderBottom: '1px solid var(--border)',
        },
      },
    },
  },
}));
};

export default getTheme;

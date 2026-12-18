import React, { useMemo, useState, useCallback } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import Box from '@mui/material/Box';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Publications from './components/Publications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import getTheme from './theme';
import { cssVariables } from './colors';
import { ColorModeContext, getInitialMode, saveMode } from './colorMode';

function App() {
  const [mode, setMode] = useState(getInitialMode);
  const toggle = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      saveMode(next);
      return next;
    });
  }, []);
  const colorMode = useMemo(() => ({ mode, toggle }), [mode, toggle]);
  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{
            ':root': { ...cssVariables(mode), colorScheme: mode },
            body: {
              transition: 'background-color 0.3s ease, color 0.3s ease',
              // スマホで単語の途中で改行しない（対応ブラウザでは文節単位で折り返す）
              wordBreak: 'auto-phrase',
              lineBreak: 'strict',
            },
            'h1, h2, h3, h4, h5, h6': { textWrap: 'balance' },
            'p': { textWrap: 'pretty' },
            '::-webkit-scrollbar': { width: 8 },
            '::-webkit-scrollbar-track': { background: 'var(--bg)' },
            '::-webkit-scrollbar-thumb': { background: 'var(--scrollbar)', borderRadius: 4 },
          }}
        />
        <ScrollToTop />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            background: 'var(--page-bg)',
            backgroundAttachment: 'fixed',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Header />

          <Box sx={{ zIndex: 1, paddingTop: { xs: '57px', sm: '65px' } }}>
            <Home />
            <About />
            <Projects />
            <Skills />
            <Publications />
            <Contact />
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;

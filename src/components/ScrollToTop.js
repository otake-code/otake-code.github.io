// src/components/ScrollToTop.js
// ページ上部へ戻るボタン。ヒーロー（写真カルーセル）が見えている間は出さず、
// カルーセルの矢印ボタンと重ならないようにする
import React, { useEffect, useState } from 'react';
import { Zoom, Fab, Box } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const home = document.getElementById('home');
      // ヒーローの下端が画面の上半分より上に行ったら出す
      const passed = home ? home.getBoundingClientRect().bottom < window.innerHeight * 0.5 : window.scrollY > 300;
      setVisible(passed);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <Zoom in={visible}>
      <Box sx={{ position: 'fixed', bottom: { xs: 20, md: 32 }, right: { xs: 16, md: 32 }, zIndex: 99 }}>
        <Fab
          size="medium"
          aria-label="ページの上部へ戻る"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          sx={{
            width: { xs: 44, md: 48 },
            height: { xs: 44, md: 48 },
            minHeight: 0,
            background: 'var(--surface-strong)',
            backdropFilter: 'blur(8px)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text)',
            boxShadow: 'none',
            '&:hover': {
              background: 'var(--surface-strong)',
              borderColor: 'var(--accent)',
              color: 'var(--accent)',
            },
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Box>
    </Zoom>
  );
}

export default ScrollToTop;

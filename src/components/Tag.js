// src/components/Tag.js
// 押せない「ラベル」。ボタンと見分けられるよう、枠なし・角は小さく・ホバーで変化しない
import React from 'react';
import { Box } from '@mui/material';

const Tag = ({ children }) => (
  <Box
    component="span"
    sx={{
      display: 'inline-block',
      px: 1,
      py: 0.25,
      borderRadius: '4px',
      background: 'var(--accent-soft)',
      color: 'var(--text-muted)',
      fontSize: '0.78rem',
      fontWeight: 500,
      lineHeight: 1.6,
      cursor: 'default',
      userSelect: 'none',
    }}
  >
    {children}
  </Box>
);

export default Tag;

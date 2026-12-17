import React from 'react';
import { useScrollTrigger, Zoom, Fab, Box } from '@mui/material';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';

function ScrollToTop(props) {
  const { window: windowProp } = props;
  const trigger = useScrollTrigger({
    target: windowProp ? windowProp() : undefined,
    disableHysteresis: true,
    threshold: 100,
  });

  const handleClick = (event) => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Zoom in={trigger}>
      <Box
        onClick={handleClick}
        role="presentation"
        sx={{ position: 'fixed', bottom: 32, right: 32, zIndex: 99 }}
      >
        <Fab
            size="medium"
            aria-label="scroll back to top"
            sx={{
                background: 'var(--surface-strong)',
                backdropFilter: 'blur(8px)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text)',
                boxShadow: 'none',
                '&:hover': {
                     background: 'var(--surface-strong)',
                     borderColor: 'var(--accent)',
                     color: 'var(--accent)',
                }
            }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Box>
    </Zoom>
  );
}

export default ScrollToTop;

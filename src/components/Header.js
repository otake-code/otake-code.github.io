// src/components/Header.js
import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  useMediaQuery,
  Container
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LightModeOutlinedIcon from '@mui/icons-material/LightModeOutlined';
import DarkModeOutlinedIcon from '@mui/icons-material/DarkModeOutlined';
import Tooltip from '@mui/material/Tooltip';
import { useColorMode } from '../colorMode';
import { useTheme, alpha } from '@mui/material/styles';
import { motion, useScroll, useSpring } from 'framer-motion';

const menuItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Publications', id: 'publications' },
  { label: 'Contact', id: 'contact' },
];

function ModeToggle() {
  const { mode, toggle } = useColorMode();
  const label = mode === 'dark' ? 'ライトモードにする' : 'ダークモードにする';
  return (
    <Tooltip title={label}>
      <IconButton onClick={toggle} aria-label={label} sx={{ width: 44, height: 44, color: 'var(--text-muted)', '&:hover': { color: 'var(--text)' } }}>
        {mode === 'dark' ? <LightModeOutlinedIcon fontSize="small" /> : <DarkModeOutlinedIcon fontSize="small" />}
      </IconButton>
    </Tooltip>
  );
}

function Header() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [activeSection, setActiveSection] = React.useState('home');
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-70px 0px -70% 0px', // Adjust to better trigger active state
      threshold: 0,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);
    menuItems.forEach((item) => {
      const elem = document.getElementById(item.id);
      if (elem) observer.observe(elem);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (sectionId === 'home') {
      // Home はページの一番上まで戻す（ヒーローの位置で止めると、まだ上にスクロールできてしまう）
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (section) {
      const offsetKey = 80; // Offset for fixed header
      const elementPosition = section.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offsetKey;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setDrawerOpen(false);
  };

  const renderMenuButtons = () => (
    <Box sx={{ display: 'flex', gap: 1 }}>
      {menuItems.map((item) => (
        <Button
          key={item.id}
          color="inherit"
          onClick={() => scrollToSection(item.id)}
          sx={{
            position: 'relative',
            px: 2,
            color: activeSection === item.id ? theme.palette.primary.main : theme.palette.text.secondary,
            fontWeight: activeSection === item.id ? 700 : 500,
            '&:hover': {
              color: 'var(--text)',
              backgroundColor: 'var(--surface)',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: 6,
              left: '50%',
              transform: activeSection === item.id ? 'translateX(-50%)' : 'translateX(-50%) scaleX(0)',
              width: '20px',
              height: '2px',
              backgroundColor: theme.palette.primary.main,
              borderRadius: '2px',
              transition: 'transform 0.3s ease',
            },
          }}
        >
          {item.label}
        </Button>
      ))}
    </Box>
  );

  const renderDrawerList = () => (
    <Box
      sx={{
        width: 280,
        height: '100%',
        backgroundColor: 'var(--bg)',
        color: 'var(--text)'
      }}
      role="presentation"
    >
      <Box sx={{ p: 4, mb: 2 }}>
        <Typography variant="h5" fontWeight="bold">
          Menu
        </Typography>
      </Box>
      <List>
        {menuItems.map((item) => (
          <ListItem
            button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            sx={{
              my: 1,
              mx: 2,
              borderRadius: 2,
              width: 'auto',
              backgroundColor: activeSection === item.id ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
              color: activeSection === item.id ? theme.palette.primary.main : theme.palette.text.secondary,
              '&:hover': {
                 backgroundColor: alpha(theme.palette.primary.main, 0.05),
              }
            }}
          >
            <ListItemText
              primary={item.label}
              primaryTypographyProps={{
                fontWeight: activeSection === item.id ? 700 : 500
              }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
      <AppBar
        position="fixed"
        sx={{
          background: 'var(--header-bg)',
          color: 'var(--text)',
          backdropFilter: 'blur(20px)',
          boxShadow: 'none',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters>
            <Typography
              variant="h5"
              sx={{
                flexGrow: 1,
                fontFamily: '"Outfit", sans-serif', // Outfit はロゴだけに使う
                fontWeight: 800,
                color: 'var(--text)',
                cursor: 'pointer',
                letterSpacing: '-0.5px'
              }}
              onClick={() => scrollToSection('home')}
            >
              Okada.Portfolio
            </Typography>

            {isMobile ? (
              <>
                <ModeToggle />
                <IconButton
                  edge="end"
                  color="inherit"
                  aria-label="menu"
                  onClick={() => setDrawerOpen(true)}
                >
                  <MenuIcon />
                </IconButton>
                <Drawer
                  anchor="right"
                  open={drawerOpen}
                  onClose={() => setDrawerOpen(false)}
                  PaperProps={{
                    sx: {
                       backdropFilter: 'blur(10px)',
                       background: 'var(--bg)',
                    }
                  }}
                >
                  {renderDrawerList()}
                </Drawer>
              </>
            ) : (
              <>
                {renderMenuButtons()}
                <Box sx={{ ml: 1 }}>
                  <ModeToggle />
                </Box>
              </>
            )}
          </Toolbar>
        </Container>
        <Box
          component={motion.div}
          aria-hidden="true"
          style={{ scaleX: progressScale, transformOrigin: '0% 50%' }}
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 2,
            background: 'var(--accent-fill)',
          }}
        />
      </AppBar>
  );
}



export default Header;


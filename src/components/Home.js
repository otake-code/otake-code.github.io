// src/components/Home.js
import React, { useState } from 'react';
import { Box, Typography, Button, Container, Grid } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import PhotoCarousel from './PhotoCarousel';
import MyGallery from './MyGallery';
import EntryAnimation from './EntryAnimation';

const slideImages = [
  `${process.env.PUBLIC_URL}/images/slide1.webp`,
  `${process.env.PUBLIC_URL}/images/slide2.webp`,
  `${process.env.PUBLIC_URL}/images/slide3.webp`,
  `${process.env.PUBLIC_URL}/images/slide4.webp`,
];
// 縦長カードに収めるときに見せたい位置（2枚目は横長なので右寄りの清水寺を見せる）
const slidePositions = ['45% 40%', '78% 50%', '50% 50%', '50% 45%'];

// ヒーローの枠付きボタン（暗い背景の上なので白系で固定）
const outlinedSx = {
  color: 'var(--hero-outline)',
  background: 'var(--hero-outline-bg)',
  backdropFilter: 'blur(8px)',
  borderColor: 'var(--hero-outline-border)',
  '&:hover': { borderColor: 'var(--hero-outline)', background: 'var(--hero-outline-hover)' },
};

const scrollToSection = (sectionId) => {
  const section = document.getElementById(sectionId);
  if (!section) return;
  const headerOffset = 80;
  window.scrollTo({
    top: section.getBoundingClientRect().top + window.pageYOffset - headerOffset,
    behavior: 'smooth',
  });
};

function Home() {
  const [index, setIndex] = useState(0);
  // null: 閉じている / 'grid': 一覧 / 画像URL: その写真を拡大
  const [gallery, setGallery] = useState(null);

  return (
    <Box
      id="home"
      sx={{
        position: 'relative',
        width: '100vw',
        minHeight: { xs: 'calc(100svh - 57px)', sm: 'calc(100svh - 65px)', md: 'calc(100vh - 65px)' },
        py: { xs: 5, md: 6 },
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--hero-base)',
        transition: 'background 0.3s ease',
      }}
    >
      {/* 背景：中央の写真をぼかして暗くしたもの（カルーセルと一緒に切り替わる） */}
      <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }} aria-hidden="true">
        <AnimatePresence initial={false}>
          <motion.img
            key={slideImages[index]}
            src={slideImages[index]}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'var(--hero-filter)',
              transform: 'scale(1.15)',
            }}
          />
        </AnimatePresence>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'var(--hero-overlay)',
          }}
        />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={{ xs: 5, md: 4 }} alignItems="center">
          {/* 左：名前と紹介 */}
          <Grid item xs={12} md={5}>
            <EntryAnimation />

            <Typography
              variant="h1"
              sx={{
                color: 'var(--hero-name)',
                fontFamily: '"Noto Sans JP", sans-serif',
                fontSize: { xs: '2.6rem', md: '3.6rem' },
                fontWeight: 800,
                letterSpacing: '0.06em',
                lineHeight: 1.15,
              }}
            >
              岡田 壮央
            </Typography>
            <Typography
              sx={{
                color: 'var(--hero-muted)',
                fontFamily: '"Outfit", sans-serif',
                fontSize: { xs: '1rem', md: '1.15rem' },
                letterSpacing: '0.18em',
                mt: 1,
              }}
            >
              OKADA Takeo
            </Typography>

            <Typography
              variant="h6"
              sx={{ color: 'var(--hero-tagline)', mt: 3, mb: 0.5, lineHeight: 1.6, fontWeight: 700 }}
            >
              VLM × 外観検査を研究中
            </Typography>
            <Typography sx={{ color: 'var(--hero-muted)', mb: 3, fontSize: { xs: '0.95rem', md: '1.05rem' } }}>
              岐阜大学大学院 自然科学技術研究科｜修士課程
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => scrollToSection('projects')}
                endIcon={<ArrowDownwardIcon />}
                sx={{ background: 'var(--hero-btn-bg)', color: 'var(--hero-btn-text)', '&:hover': { background: 'var(--hero-btn-hover)' } }}
              >
                Projects
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => scrollToSection('publications')}
                startIcon={<ArticleOutlinedIcon />}
                endIcon={<ArrowDownwardIcon />}
                sx={outlinedSx}
              >
                Publications
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="https://github.com/otake-code"
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<GitHubIcon />}
                endIcon={<NorthEastIcon />}
                sx={outlinedSx}
              >
                GitHub
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => setGallery('grid')}
                aria-haspopup="dialog"
                startIcon={<PhotoLibraryOutlinedIcon />}
                sx={outlinedSx}
              >
                Gallery
              </Button>
            </Box>
          </Grid>

          {/* 右：写真のカルーセル */}
          <Grid item xs={12} md={7}>
            <PhotoCarousel
              images={slideImages}
              positions={slidePositions}
              index={index}
              onIndexChange={setIndex}
              onOpen={(i) => setGallery(slideImages[i])}
            />
          </Grid>
        </Grid>
      </Container>

      {gallery && (
        <MyGallery
          images={slideImages}
          initialImage={gallery === 'grid' ? null : gallery}
          onClose={() => setGallery(null)}
        />
      )}
    </Box>
  );
}

export default Home;

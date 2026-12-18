// src/components/About.js
import React, { useRef } from 'react';
import { Box, Typography, Container, Grid, Paper, Button, IconButton, Tooltip } from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { EMAIL, GITHUB_URL } from '../links';
import GitHubIcon from '@mui/icons-material/GitHub';
import ThreeSixtyIcon from '@mui/icons-material/ThreeSixty';
import Tag from './Tag';
import { motion } from 'framer-motion';

const About = () => {
  const [isFlipped, setIsFlipped] = React.useState(false);
  const [rotateY, setRotateY] = React.useState(0);
  const containerRef = useRef(null);

  const handleCardClick = (e) => {
    e.stopPropagation(); // Prevent immediate bubbling if any
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const width = rect.width;

    // "Super Spin" logic
    const spinAmount = 360 + 180;
    let newRotateY = rotateY;

    if (x > width / 2) {
      newRotateY -= spinAmount;
    } else {
      newRotateY += spinAmount;
    }

    setRotateY(newRotateY);
    setIsFlipped(!isFlipped);
  };

  const handleReturn = (e) => {
    e.stopPropagation();
    const spinAmount = 360 + 180;
    setRotateY(prev => prev + spinAmount);
    setIsFlipped(false);
  };

  return (
    <Box
      id="about"
      ref={containerRef}
      sx={{
        position: 'relative',
        py: { xs: 6, md: 7 },
        overflow: 'hidden'
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Typography
            variant="h2"
            align="center"
            gutterBottom
            sx={{
              color: 'var(--text)',
              mb: { xs: 5, md: 6 }
            }}
          >
            About Me
          </Typography>
        </motion.div>

        {/* Reverted to Grid Layout with Center Alignment */}
        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">

          {/* Linked Icon Button (Avatar) - LEFT side */}
          <Grid item xs={12} md={5}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Floating Animation Wrapper */}
              <motion.div>
                {/* 3D Card Container */}
                  <Box
                    onClick={handleCardClick}
                    role="button"
                    tabIndex={0}
                    aria-label="アバターを裏返して GitHub へのリンクを表示"
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setRotateY((prev) => prev - (360 + 180)); setIsFlipped((f) => !f); } }}
                    sx={{
                      '&:hover .avatar-hint, &:focus-visible .avatar-hint': { background: 'rgba(0, 0, 0, 0.6)', color: '#fff' },
                      '&:focus-visible': { outline: '2px solid var(--accent)', outlineOffset: 8, borderRadius: '50%' },
                      position: 'relative',
                      width: '100%',
                      maxWidth: { xs: 240, md: 270 },
                      margin: '0 auto',
                      perspective: '1500px',
                      cursor: 'pointer',
                      aspectRatio: '1/1',
                    }}
                  >
                  <motion.div
                    style={{
                      width: '100%',
                      height: '100%',
                      position: 'relative',
                      transformStyle: 'preserve-3d',
                    }}
                    animate={{ rotateY: rotateY }}
                    transition={{
                      duration: 0.9,
                      ease: "easeOut"
                    }}
                  >
                    {/* Front Face */}
                    <Box
                      sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: -20,
                          left: -20,
                          width: 'calc(100% + 40px)',
                          height: 'calc(100% + 40px)',
                          border: '2px solid var(--accent-border)',
                          borderRadius: '50%',
                          zIndex: 0,
                        },
                        '&::after': {
                          content: '""',
                          position: 'absolute',
                          bottom: -20,
                          right: -20,
                          width: 'calc(100% + 40px)',
                          height: 'calc(100% + 40px)',
                          border: '2px solid var(--border)',
                          borderRadius: '50%',
                          zIndex: 0,
                        }
                      }}
                    >
                      <Box
                        component="img"
                        src={`${process.env.PUBLIC_URL}/images/me.webp`}
                        alt="My Avatar"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          borderRadius: '50%',
                          border: '4px solid var(--border)',
                          boxShadow: '0 8px 32px var(--shadow)',
                          filter: 'grayscale(20%)',
                          transition: 'filter 0.3s ease',
                        }}
                      />
                      <Box
                        className="avatar-hint"
                        sx={{
                          position: 'absolute',
                          bottom: 14,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.4,
                          px: 1,
                          py: 0.25,
                          borderRadius: 10,
                          background: 'rgba(0, 0, 0, 0.25)',
                          color: 'rgba(255, 255, 255, 0.6)',
                          fontSize: '0.72rem',
                          fontWeight: 500,
                          letterSpacing: '0.08em',
                          pointerEvents: 'none',
                          zIndex: 2,
                          whiteSpace: 'nowrap',
                          transition: 'background 0.2s ease',
                        }}
                      >
                        <ThreeSixtyIcon sx={{ fontSize: 13 }} />
                        Spin
                      </Box>
                    </Box>

                    {/* Back Face */}
                    <Box
                      sx={{
                        position: 'absolute',
                        width: '100%',
                        height: '100%',
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                        borderRadius: '50%',
                        background: 'var(--surface-strong)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '4px solid var(--accent-border)',
                      }}
                    >
                      <Button
                        variant="text"
                        href="https://github.com/otake-code"
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          color: 'var(--text)',
                          textTransform: 'none',
                          flexDirection: 'column',
                          gap: 1,
                          '&:hover': {
                            background: 'transparent',
                            '& .MuiSvgIcon-root': {
                              transform: 'scale(1.2)',
                              color: 'var(--accent)'
                            }
                          }
                        }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <GitHubIcon sx={{ fontSize: 80, transition: 'all 0.3s ease' }} />
                        <Typography variant="h5" fontWeight={600} sx={{ mt: 2 }}>
                          @otake-code
                        </Typography>
                      </Button>

                      <Button
                        size="small"
                        onClick={handleReturn}
                        sx={{ mt: 3, color: 'var(--text-subtle)' }}
                      >
                        Spin More
                      </Button>
                    </Box>
                  </motion.div>
                </Box>
              </motion.div>
            </motion.div>
          </Grid>

          {/* Text Content - RIGHT side */}
          <Grid item xs={12} md={7}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
            <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.5, md: 3 },
                  background: 'var(--surface)',
                  backdropFilter: 'var(--glass-blur)',
                  boxShadow: 'var(--card-shadow)',
                  border: '1px solid var(--border)',
                  borderRadius: 4,
                }}
              >
                {/* 名前と肩書き、その右に連絡先のアイコンボタン */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 2 }}>
                  <Box>
                    <Typography variant="h5" color="primary" gutterBottom fontWeight={600} sx={{ mb: 1 }}>
                      Okada Takeo
                    </Typography>
                    <Typography variant="h6" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                      Gifu University Student | Researcher
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
                    {[
                      { label: 'メールを送る', href: `mailto:${EMAIL}`, icon: <MailOutlineIcon fontSize="small" /> },
                      { label: 'GitHub ↗', href: GITHUB_URL, icon: <GitHubIcon fontSize="small" />, external: true },
                    ].map((l) => (
                      <Tooltip key={l.label} title={l.label} arrow>
                        <IconButton
                          component="a"
                          href={l.href}
                          aria-label={l.label}
                          {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          sx={{
                            width: 40,
                            height: 40,
                            color: 'var(--text)',
                            border: '1px solid var(--border-strong)',
                            '&:hover': { color: 'var(--accent)', borderColor: 'var(--accent)', background: 'var(--accent-soft)' },
                          }}
                        >
                          {l.icon}
                        </IconButton>
                      </Tooltip>
                    ))}
                  </Box>
                </Box>
                <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, fontSize: '1rem', mb: 2 }}>
                  情報系専攻の岡田です。Vision &amp; Languageの研究に取り組んでいます。<br />
                  最新のAI技術を活用した、実世界の問題解決に興味があります。
                </Typography>
                <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, fontSize: '1rem', mb: 3 }}>
                  趣味は写真撮影と旅行です。<br />
                </Typography>

                <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {['Vision & Language', 'Deep Learning', 'Web Development'].map((tag, i) => (
                    <motion.span
                      key={tag}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.08 }}
                    >
                      <Tag>{tag}</Tag>
                    </motion.span>
                  ))}
                </Box>

                {/* Timeline Section */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant="h6" color="primary" gutterBottom sx={{ mb: 2, fontWeight: 600, fontSize: '1.1rem' }}>
                    Education & Experience
                  </Typography>
                  <Box sx={{ position: 'relative', ml: 1, pl: 4, py: 0.5 }}>
                    {/* 経歴の縦線：見えたら上から下へ伸びる */}
                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, margin: '-60px' }}
                      transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 2, background: 'var(--accent-border)', transformOrigin: 'top' }}
                    />
                    {[
                      {
                        period: '2025.04 – 現在',
                        title: '修士課程（工学）',
                        org: '岐阜大学大学院 – 自然科学技術研究科 知能理工学専攻 知能情報学領域'
                      },
                      {
                        period: '2023.10 – 現在',
                        title: '研究室配属',
                        org: '岐阜大学 – 工学部 加藤研究室'
                      },
                      {
                        period: '2021.04 – 2025.03',
                        title: '学士課程（工学）',
                        org: '岐阜大学 – 工学部 電気電子・情報工学科 情報コース'
                      }
                    ].map((item, index) => (
                      <Box
                        key={index}
                        component={motion.div}
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5, delay: 0.45 + index * 0.3, ease: 'easeOut' }}
                        sx={{ mb: 2.5, position: 'relative' }}
                      >
                        {/* Dot：線が届いたところでぽんと出る */}
                        <Box
                          component={motion.div}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true, margin: '-60px' }}
                          transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.45 + index * 0.3 }}
                          sx={{
                            position: 'absolute',
                            left: -41,
                            top: 6,
                            width: 14,
                            height: 14,
                            borderRadius: '50%',
                            background: 'var(--bg)',
                            border: '3px solid var(--accent-fill)',
                            
                            zIndex: 1
                          }}
                        />
                        <Typography variant="subtitle2" sx={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.85rem' }}>
                          {item.period}
                        </Typography>
                        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600, mt: 0.2 }}>
                          {item.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.2, fontSize: '0.9rem' }}>
                          {item.org}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;

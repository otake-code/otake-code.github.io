// src/components/Projects.js
import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent, CardMedia, Button } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import Tag from './Tag';

const projects = [
  {
    title: 'カフェ提案アプリ',
    description: '生成AIを用いて、個人の好みに合わせたカフェを提案。',
    award: 'Hack Aichi 2024 審査員賞',

    image: `${process.env.PUBLIC_URL}/images/project-cafe-2.webp`,
    // 画像の上端・下端の色（画像を切り抜かずに全体を見せ、余った部分をこの色で埋める）
    imageEdges: ['#fef8f1', '#f2eade'],
    link: 'https://github.com/otake-code/HackAichi',
    tags: ['Python','React', 'OpenAI API', 'Google Maps API']
  },
  {
    title: '高齢者検知システム',
    description: '顔認識によって高齢者の外出を検知し、ドアの施錠と家族への通知を行うシステム。',
    image: `${process.env.PUBLIC_URL}/images/project-elder-2.webp`,
    imageEdges: ['#fbe6d3', '#ebb585'],
    link: 'https://github.com/otake-code/facial-recognition-system',
    tags: ['Python', 'OpenCV', 'Raspberry Pi']
  },
];

const Projects = () => {
  return (
    <Box
      id="projects"
      sx={{
        py: { xs: 6, md: 7 },
        position: 'relative'
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <Typography
            variant="h2"
            align="center"
            gutterBottom
            sx={{
              color: 'var(--text)',
              mb: 5
            }}
          >
            Projects
          </Typography>
          <Typography align="center" color="text.secondary" sx={{ mt: -3.5, mb: 5 }}>
            研究外で取り組んだ開発プロジェクト
          </Typography>
        </motion.div>

        <Grid container spacing={3}>
          {projects.map((proj, idx) => (
            <Grid item xs={12} md={6} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                style={{ height: '100%' }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'stretch',
                    background: 'var(--surface)',
                    backdropFilter: 'var(--glass-blur)',
                    boxShadow: 'var(--card-shadow)',
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    overflow: 'hidden',
                  }}
                >
                  {/* 画像は左に置き、切り抜かずに全体を見せる（人物などが見切れないように）。
                      枠はカードの高さいっぱいに伸ばし、最低でも 3:4 の高さを取る */}
                  <Box
                    sx={{
                      position: 'relative',
                      width: { xs: '38%', sm: '32%' },
                      flexShrink: 0,
                      alignSelf: 'stretch',
                      borderRight: '1px solid var(--border)',
                      // 画像より枠が縦に長いときの余白を、画像の上端・下端と同じ色で埋める
                      background: proj.imageEdges ? `linear-gradient(to bottom, ${proj.imageEdges[0]} 50%, ${proj.imageEdges[1]} 50%)` : 'transparent',
                    }}
                  >
                    <Box sx={{ paddingTop: '133.33%' }} />
                    <CardMedia
                      component="img"
                      image={proj.image}
                      alt={proj.title}
                      loading="lazy"
                      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, minWidth: 0 }}>
                  <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: { xs: 2, sm: 2.5 } } }}>
                    <Typography variant="h5" fontWeight={600} sx={{ color: 'var(--text)', fontSize: { xs: '1.05rem', sm: '1.25rem' }, mb: 1 }}>
                      {proj.title}
                    </Typography>
                    {proj.award && (
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.5,
                          mb: 1.25,
                          px: 1,
                          py: 0.4,
                          borderRadius: '4px',
                          background: 'var(--accent-tint)',
                          color: 'var(--accent)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                        }}
                      >
                        <EmojiEventsOutlinedIcon sx={{ fontSize: 17 }} />
                        {proj.award}
                      </Box>
                    )}
                    <Box sx={{ mb: 1.5, display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                      {proj.tags && proj.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                      {proj.description}
                    </Typography>

                    {/* ボタンは説明文のすぐ下に置く（カードの下端に押しやらない） */}
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      endIcon={<NorthEastIcon sx={{ fontSize: '1rem !important' }} />}
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        mt: 2,
                        color: 'var(--text)',
                        borderColor: 'var(--border-strong)',
                        '&:hover': { borderColor: 'var(--accent)', background: 'var(--accent-soft)' },
                      }}
                    >
                      GitHub で見る
                    </Button>
                  </CardContent>
                  </Box>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;

// src/components/Projects.js
import React from 'react';
import { Box, Typography, Container, Grid, Card, CardContent, CardMedia, CardActions, Button, Chip } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';

const projects = [
  {
    title: 'カフェ提案アプリ',
    description: '生成AIを用いて、個人の好みに合わせたカフェを提案。\nHack Aichi 2024 審査員賞を受賞。',

    image: `${process.env.PUBLIC_URL}/images/project-cafe.webp`,
    link: 'https://github.com/otake-code/HackAichi',
    tags: ['Python','React', 'OpenAI API', 'Google Maps API']
  },
  {
    title: '高齢者検知システム',
    description: '顔認識によって高齢者の外出を検知し、ドアの施錠と家族への通知を行うシステム。',
    image: `${process.env.PUBLIC_URL}/images/project-elder.webp`,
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
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    background: 'var(--surface)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid var(--border)',
                    borderRadius: 4,
                    overflow: 'hidden',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 28px var(--shadow)',
                      border: '1px solid var(--accent-border)',
                    }
                  }}
                >
                  <Box sx={{ overflow: 'hidden', position: 'relative' }}>
                    <CardMedia
                      component="img"
                      height="205"
                      image={proj.image}
                      alt={proj.title}
                      sx={{

                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to top, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0) 45%)',
                        pointerEvents: 'none'
                      }}
                    />
                  </Box>

                  <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                    <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ color: 'var(--text)' }}>
                      {proj.title}
                    </Typography>
                    <Box sx={{ mb: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {proj.tags && proj.tags.map((tag) => (
                        <Chip
                          key={tag}
                          label={tag}
                          size="small"
                          sx={{
                            backgroundColor: 'var(--surface)',
                            color: 'var(--text-muted)',
                            border: '1px solid var(--border-strong)'
                          }}
                        />
                      ))}
                    </Box>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7, whiteSpace: 'pre-line' }}>
                      {proj.description}
                    </Typography>
                  </CardContent>

                  <CardActions sx={{ p: 2.5, pt: 0 }}>
                    <Button
                      variant="outlined"
                      startIcon={<GitHubIcon />}
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{
                        color: 'var(--text)',
                        borderColor: 'var(--border-strong)',
                        '&:hover': { borderColor: 'var(--accent)', background: 'var(--accent-soft)' },
                      }}
                    >
                      View Code
                    </Button>
                    {/* <Button
                      variant="outlined"
                      startIcon={<LaunchIcon />}
                      fullWidth
                    >
                      Demo
                    </Button> */}
                  </CardActions>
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

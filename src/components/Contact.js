// src/components/Contact.js
import React from 'react';
import { Box, Typography, Container, Paper, Grid, Button } from '@mui/material';
import { motion } from 'framer-motion';
import GitHubIcon from '@mui/icons-material/GitHub';
import NorthEastIcon from '@mui/icons-material/NorthEast';
import EmailIcon from '@mui/icons-material/Email';
import { EMAIL, GITHUB_URL } from '../links';

const Contact = () => {
  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 6, md: 7 },
        position: 'relative'
      }}
    >
      <Container maxWidth="md">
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
              mb: 5
            }}
          >
            Contact
          </Typography>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 4.5 },
              background: 'var(--surface)',
              backdropFilter: 'var(--glass-blur)',
                  boxShadow: 'var(--card-shadow)',
              border: '1px solid var(--border)',
              borderRadius: 4,
              textAlign: 'center'
            }}
          >
            <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 4 }}>
              お気軽にご連絡ください。<br />
            </Typography>

            <Grid container spacing={2.5} justifyContent="center">
              <Grid item>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<EmailIcon />}
                  href={`mailto:${EMAIL}`}
                  sx={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text)',
                    px: 3.5,
                    minWidth: 200,
                    py: 1.25,
                    fontSize: '1rem',
                    borderRadius: '8px',
                    '&:hover': {
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      background: 'var(--accent-soft)'
                    }
                  }}
                >
                  Email Me
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<GitHubIcon />}
                  endIcon={<NorthEastIcon />}
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text)',
                    px: 3.5,
                    minWidth: 200,
                    py: 1.25,
                    fontSize: '1rem',
                    borderRadius: '8px',
                    '&:hover': {
                      borderColor: 'var(--accent)',
                      color: 'var(--accent)',
                      background: 'var(--accent-soft)'
                    }
                  }}
                >
                  GitHub
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Contact;

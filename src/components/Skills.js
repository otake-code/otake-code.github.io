// src/components/Skills.js
import React from 'react';
import { Box, Typography, Grid, Container, Paper, Tooltip } from '@mui/material';
import { motion } from 'framer-motion';
import { useColorMode } from '../colorMode';

const icon = (file) => `${process.env.PUBLIC_URL}/icons/${file}`;

// 研究で日常的に使うもの（説明付きで大きく表示）
const coreSkills = [
  { name: 'Python', icon: icon('python.svg'), description: '機械学習の研究や制作物のバックエンドとして最も多く使用' },
  { name: 'PyTorch', icon: icon('pytorch.svg'), description: 'Deep Learning の実装で使用' },
  { name: 'Hugging Face Transformers', icon: icon('huggingface.svg'), description: '自然言語処理モデルの利用・実装に使用' },
  { name: 'Docker', icon: icon('docker.svg'), description: '研究環境や GPU 実行用の仮想環境として常用' },
  { name: 'Slurm', icon: icon('slurm.png'), description: '研究室で導入されたジョブ管理ツールとして常用' },
  { name: 'Linux', icon: icon('linux.svg'), description: 'サーバー運用・開発環境構築として常用' },
];

// そのほかのスキル（チップで一覧表示、説明はツールチップ）
const otherSkills = [
  {
    category: 'Data & Tools',
    items: [
      { name: 'Jupyter Notebook', icon: icon('jupyter.svg'), description: '対話型環境で画像やグラフの可視化に使用' },
      { name: 'pandas', icon: icon('pandas.svg'), description: 'CSVデータを解析・整理するために使用' },
      { name: 'Matplotlib', icon: icon('matplotlib.svg'), description: '実験結果のグラフ作成時に使用' },
      { name: 'Bash', icon: icon('bash.png'), invertInDark: true, description: 'タスク自動化や環境構築スクリプト作成に使用' },
      { name: 'Git', icon: icon('git.svg'), description: 'チーム開発時のバージョン管理に使用' },
      { name: 'GitHub', icon: icon('github.svg'), invertInDark: true, description: 'バージョン管理・バックアップ・デプロイ先として使用' },
    ],
  },
  {
    category: 'Web & App',
    items: [
      { name: 'React', icon: icon('react.svg'), description: 'WEBアプリや本ホームページのUI実装' },
      { name: 'JavaScript', icon: icon('javascript.svg'), description: '各アプリ・サイトのUI部分の実装に使用' },
      { name: 'HTML', icon: icon('html.svg'), description: '各アプリ・サイトのUI部分の実装に使用' },
      { name: 'CSS', icon: icon('css.svg'), description: '各アプリ・サイトのUI部分の実装に使用' },
      { name: 'GCP', icon: icon('gcp.svg'), description: 'カフェ提案アプリのサーバーとして利用' },
      { name: 'AWS', icon: icon('aws.svg'), lightIcon: icon('aws-light.svg'), description: 'EC2 を開発・実験環境として使用' },
      { name: 'Java', icon: icon('java.svg'), description: 'ゲーム開発、Androidアプリ開発に使用' },
      { name: 'Android', icon: icon('android.svg'), description: 'IDE に Android Studio、言語に Java を使用してAndroidアプリを開発' },
    ],
  },
  {
    category: 'Coursework',
    items: [
      { name: 'C', icon: icon('c.svg'), description: '大学の講義で学習。PIC16F88による電子ルーレットや音声制御車の制作に使用' },
      { name: 'C++', icon: icon('cpp.svg'), description: '大学の講義で学習。ポインタと構造体を用いた連結リスト作成に使用' },
      { name: 'PHP', icon: icon('php.svg'), description: '大学の講義でデータベースの作成・操作を学習' },
      { name: 'SQLite', icon: icon('sqlite.svg'), description: '大学の講義で使用。軽量データベースの基礎を学習' },
    ],
  },
];

// 黒いアイコンはダークで反転し、AWS はライト用に文字の濃い版を使う
const SkillIcon = ({ skill, size }) => {
  const { mode } = useColorMode();
  const src = mode === 'light' && skill.lightIcon ? skill.lightIcon : skill.icon;
  return (
    <Box
      component="img"
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      sx={{ width: size, height: size, objectFit: 'contain', flexShrink: 0, filter: mode === 'dark' && skill.invertInDark ? 'invert(1)' : 'none' }}
    />
  );
};

const Skills = () => {
  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 6, md: 7 },
        position: 'relative',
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
              mb: 5,
            }}
          >
            Skills
          </Typography>
        </motion.div>

        {/* 研究で日常的に使用 */}
        <Typography variant="h6" component="h3" sx={{ mb: 2, borderLeft: '4px solid var(--accent)', pl: 2, fontWeight: 700 }}>
          研究で日常的に使用
        </Typography>
        <Grid container spacing={2} sx={{ mb: 5 }}>
          {coreSkills.map((skill, idx) => (
            <Grid item xs={12} sm={6} md={4} key={skill.name}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                style={{ height: '100%' }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    background: 'var(--accent-soft)',
                    border: '1px solid var(--accent-border)',
                    borderRadius: 3,
                  }}
                >
                  <SkillIcon skill={skill} size={36} />
                  <Box>
                    <Typography sx={{ fontWeight: 700, lineHeight: 1.3 }}>{skill.name}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {skill.description}
                    </Typography>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* そのほか */}
        <Grid container spacing={3}>
          {otherSkills.map((group) => (
            <Grid item xs={12} md={4} key={group.category}>
              <Typography variant="h6" component="h3" sx={{ mb: 1.5, borderLeft: '4px solid var(--border-strong)', pl: 2, fontWeight: 600, color: 'text.secondary' }}>
                {group.category}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {group.items.map((skill) => (
                  <Tooltip key={skill.name} title={skill.description} arrow enterTouchDelay={0}>
                    <Box
                      tabIndex={0}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1,
                        px: 1.5,
                        py: 0.75,
                        borderRadius: 10,
                        background: 'var(--surface)',
                        border: '1px solid var(--border)',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        cursor: 'default',
                        transition: 'border-color 0.2s ease, background 0.2s ease',
                        '&:hover, &:focus-visible': {
                          borderColor: 'var(--accent-border)',
                          background: 'var(--accent-soft)',
                          outline: 'none',
                        },
                      }}
                    >
                      <SkillIcon skill={skill} size={20} />
                      {skill.name}
                    </Box>
                  </Tooltip>
                ))}
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;

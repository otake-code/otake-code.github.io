// src/components/PhotoCarousel.js
// 写真を横に回すカルーセル（中央が大きく、両隣は奥に傾けて見せる）
// 操作：スワイプ／ドラッグ、左右ボタン、キーボードの ← →、横のカードを押すと中央へ、中央を押すと拡大
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Box, IconButton, ButtonBase } from '@mui/material';
import { motion, useReducedMotion } from 'framer-motion';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomOutMapIcon from '@mui/icons-material/ZoomOutMap';

const SWIPE_PX = 40;

// 中央からの差（-n/2〜n/2 に丸めて、ぐるっと回るようにする）
const circularOffset = (i, index, n) => {
  let d = i - index;
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  return d;
};

const PhotoCarousel = ({ images, positions = [], index, onIndexChange, onOpen, intervalTime = 6000 }) => {
  const n = images.length;
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef(null);
  // ドラッグで回した直後の「クリック」を無視するための目印
  const dragged = useRef(false);

  const go = useCallback((delta) => onIndexChange((index + delta + n) % n), [index, n, onIndexChange]);

  // 操作したら少しのあいだ自動回転を止める
  const interact = useCallback(() => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 10000);
  }, []);
  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  useEffect(() => {
    if (reduceMotion || paused || n < 2) return undefined;
    const t = setTimeout(() => go(1), intervalTime);
    return () => clearTimeout(t);
  }, [go, intervalTime, n, paused, reduceMotion]);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); interact(); go(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); interact(); go(1); }
  };

  const arrowSx = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 20,
    color: 'white',
    border: '1px solid rgba(255,255,255,0.45)',
    background: 'rgba(0,0,0,0.35)',
    backdropFilter: 'blur(6px)',
    '&:hover': { background: 'rgba(0,0,0,0.55)', borderColor: 'white' },
  };

  return (
    <Box
      role="region"
      aria-roledescription="carousel"
      aria-label="写真"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      sx={{
        position: 'relative',
        width: '100%',
        outline: 'none',
        '&:focus-visible': { outline: '2px solid rgba(255,255,255,0.7)', outlineOffset: 6, borderRadius: 2 },
      }}
    >
      {/* カードの並び（横にドラッグで回せる） */}
      <Box
        component={motion.div}
        onPanStart={() => { dragged.current = true; }}
        onPanEnd={(_, info) => {
          if (info.offset.x < -SWIPE_PX) { interact(); go(1); }
          if (info.offset.x > SWIPE_PX) { interact(); go(-1); }
          setTimeout(() => { dragged.current = false; }, 0);
        }}
        sx={{
          position: 'relative',
          height: { xs: 300, sm: 380, md: 440 },
          perspective: '1200px',
          touchAction: 'pan-y',
          cursor: 'grab',
          '&:active': { cursor: 'grabbing' },
          userSelect: 'none',
        }}
      >
        {images.map((src, i) => {
          const d = circularOffset(i, index, n);
          const abs = Math.abs(d);
          const isCenter = d === 0;
          const visible = abs <= 1;
          return (
            // 外側で中央に置き、内側（motion）だけを横に動かす
            <Box
              key={src}
              sx={{
                position: 'absolute',
                top: 0,
                left: '50%',
                height: '100%',
                aspectRatio: '3 / 4',
                transform: 'translateX(-50%)',
                transformStyle: 'preserve-3d',
                zIndex: 10 - abs,
                pointerEvents: visible ? 'auto' : 'none',
              }}
            >
            <motion.div
              initial={false}
              animate={{
                x: `${d * 62}%`,
                rotateY: d * -28,
                scale: isCenter ? 1 : 0.8,
                opacity: visible ? (isCenter ? 1 : 0.55) : 0,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 260, damping: 30 }}
              style={{ width: '100%', height: '100%' }}
            >
              <ButtonBase
                aria-label={isCenter ? `写真 ${i + 1} を拡大して見る` : `写真 ${i + 1} を中央に表示`}
                tabIndex={visible ? 0 : -1}
                onClick={() => {
                  if (dragged.current) return;
                  interact();
                  if (isCenter) onOpen(i);
                  else onIndexChange(i);
                }}
                sx={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  boxShadow: isCenter ? '0 24px 48px rgba(0,0,0,0.5)' : '0 12px 24px rgba(0,0,0,0.4)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  display: 'block',
                  position: 'relative',
                  '&:hover .zoom-hint': { background: 'rgba(0,0,0,0.75)' },
                }}
              >
                <Box
                  component="img"
                  src={src}
                  alt=""
                  draggable={false}
                  decoding="async"
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: positions[i] || 'center', display: 'block' }}
                />
                {isCenter && (
                  <Box
                    className="zoom-hint"
                    sx={{
                      position: 'absolute',
                      right: 10,
                      bottom: 10,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 34,
                      height: 34,
                      borderRadius: '50%',
                      background: 'rgba(0,0,0,0.55)',
                      color: 'white',
                      transition: 'background 0.2s ease',
                    }}
                  >
                    <ZoomOutMapIcon sx={{ fontSize: 18 }} />
                  </Box>
                )}
              </ButtonBase>
            </motion.div>
            </Box>
          );
        })}

        <IconButton aria-label="前の写真" onClick={() => { interact(); go(-1); }} sx={{ ...arrowSx, left: { xs: 0, md: 8 } }}>
          <ChevronLeftIcon />
        </IconButton>
        <IconButton aria-label="次の写真" onClick={() => { interact(); go(1); }} sx={{ ...arrowSx, right: { xs: 0, md: 8 } }}>
          <ChevronRightIcon />
        </IconButton>
      </Box>

      {/* ドット */}
      <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 2.5 }}>
        {images.map((_, i) => (
          <ButtonBase
            key={i}
            aria-label={`写真 ${i + 1} を表示`}
            aria-current={i === index ? 'true' : undefined}
            onClick={() => { interact(); onIndexChange(i); }}
            sx={{
              width: i === index ? 22 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === index ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.4)',
              transition: 'width 0.3s ease, background-color 0.3s ease',
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.75)' },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default PhotoCarousel;

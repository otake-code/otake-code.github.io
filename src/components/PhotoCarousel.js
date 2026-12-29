// src/components/PhotoCarousel.js
// 写真を横に回すカルーセル。位置を連続した値（pos）で持ち、ドラッグ中は指に付いて動き、
// 離すと勢いのぶん回ってからばねでゆっくり止まる（余韻）。自動でも回り続ける。
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Box, IconButton, ButtonBase, useMediaQuery } from '@mui/material';
import { motion, animate, useMotionValue, useTransform, useMotionValueEvent } from 'framer-motion';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ZoomOutMapIcon from '@mui/icons-material/ZoomOutMap';

const AUTO_MS = 4000;          // 自動で回る間隔
const RESUME_MS = 6000;        // 操作のあと自動回転を再開するまで
const SPRING = { type: 'spring', stiffness: 70, damping: 16, mass: 1 };     // 余韻のあるばね
const SWIPE_START = 12;        // 指がこれだけ動いたら、横のスワイプか縦のスクロールかを決める（px）
const AUTO_EASE = { duration: 1.6, ease: [0.16, 1, 0.3, 1] };               // 自動回転はゆっくり止まる

// 中央からの差（-n/2〜n/2、小数のまま）
const circular = (i, pos, n) => {
  let d = (((i - pos) % n) + n) % n;
  if (d > n / 2) d -= n;
  return d;
};

const Card = ({ src, i, n, pos, position, isCenter, isTouch, onClick }) => {
  const d = useTransform(pos, (p) => circular(i, p, n));
  const x = useTransform(d, (v) => `${v * 52}%`);
  const rotateY = useTransform(d, (v) => Math.max(-1.6, Math.min(1.6, v)) * -30);
  const scale = useTransform(d, (v) => 1 - Math.min(Math.abs(v), 2) * 0.14);
  const opacity = useTransform(d, (v) => {
    const a = Math.abs(v);
    if (a <= 1) return 1 - a * 0.35;          // 中央 1 → 両隣 0.65
    return Math.max(0, 0.65 - (a - 1) * 0.55); // 外側はうっすら、裏に回る前に消える
  });
  const zIndex = useTransform(d, (v) => Math.round(100 - Math.abs(v) * 20));
  const shade = useTransform(d, (v) => Math.min(Math.abs(v), 1) * 0.35);

  return (
    <motion.div
      style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        height: '100%',
        aspectRatio: '3 / 4',
        translateX: '-50%',
        x,
        rotateY,
        scale,
        opacity,
        zIndex,
      }}
    >
      {/* スマホでは写真そのものは押せない（スクロール中に触れて開くのを防ぐ）。拡大は右下のボタンから */}
      <Box
        component={isTouch ? 'div' : ButtonBase}
        {...(isTouch ? {} : {
          'aria-label': isCenter ? `写真 ${i + 1} を拡大して見る` : `写真 ${i + 1} を中央に表示`,
          tabIndex: isCenter ? 0 : -1,
          onClick,
        })}
        sx={{
          width: '100%',
          height: '100%',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: '0 24px 50px rgba(0,0,0,0.5)',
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
          sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position || 'center', display: 'block' }}
        />
        {/* 奥のカードほど暗く */}
        <motion.div style={{ position: 'absolute', inset: 0, background: '#000', opacity: shade, pointerEvents: 'none' }} />
        {isCenter && (
          <Box
            className="zoom-hint"
            component={isTouch ? ButtonBase : 'span'}
            {...(isTouch ? { 'aria-label': `写真 ${i + 1} を拡大して見る`, onClick } : {})}
            sx={{
              position: 'absolute',
              right: 12,
              bottom: 12,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: isTouch ? 44 : 36,
              height: isTouch ? 44 : 36,
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.55)',
              color: 'white',
              transition: 'background 0.2s ease',
            }}
          >
            <ZoomOutMapIcon sx={{ fontSize: 19 }} />
          </Box>
        )}
      </Box>
    </motion.div>
  );
};

const PhotoCarousel = ({ images, positions = [], index, onIndexChange, onOpen }) => {
  const n = images.length;
  const isTouch = useMediaQuery('(hover: none) and (pointer: coarse)');
  const pos = useMotionValue(0);
  const anim = useRef(null);
  const stageRef = useRef(null);
  const drag = useRef({ active: false, moved: false, start: 0 });
  const [pausedUntil, setPausedUntil] = useState(0);

  // pos が変わったら、いちばん手前の写真を親に知らせる（背景とドットが追従する）
  useMotionValueEvent(pos, 'change', (p) => {
    const i = ((Math.round(p) % n) + n) % n;
    if (i !== index) onIndexChange(i);
  });

  const runTo = useCallback((target, opts = SPRING) => {
    anim.current?.stop();
    anim.current = animate(pos, target, opts);
  }, [pos]);

  const pauseAuto = () => setPausedUntil(Date.now() + RESUME_MS);
  const step = (delta) => { pauseAuto(); runTo(Math.round(pos.get()) + delta); };
  const goToIndex = (i) => { pauseAuto(); runTo(Math.round(pos.get()) + Math.round(circular(i, Math.round(pos.get()), n))); };

  // 自動回転（ドラッグ中と操作直後は休む）
  useEffect(() => {
    if (n < 2) return undefined;
    const t = setInterval(() => {
      if (drag.current.active || Date.now() < pausedUntil) return;
      runTo(Math.round(pos.get()) + 1, AUTO_EASE);
    }, AUTO_MS);
    return () => clearInterval(t);
  }, [n, pausedUntil, pos, runTo]);

  useEffect(() => () => anim.current?.stop(), []);

  const cardWidth = () => (stageRef.current ? stageRef.current.offsetHeight * 0.75 : 300);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  };

  const arrowSx = {
    position: 'absolute',
    top: '50%',
    transform: 'translateY(-50%)',
    zIndex: 200,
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
      sx={{
        position: 'relative',
        width: '100%',
        outline: 'none',
        '&:focus-visible': { outline: '2px solid rgba(255,255,255,0.7)', outlineOffset: 6, borderRadius: 2 },
      }}
    >
      <Box
        ref={stageRef}
        component={motion.div}
        onPanStart={() => {
          drag.current = { active: false, moved: true, start: 0, from: 0, vertical: false };
        }}
        onPan={(_, info) => {
          const s = drag.current;
          if (s.vertical) return;
          if (!s.active) {
            // 縦に動いていたらページのスクロールとみなし、指を離すまで写真は動かさない
            const ax = Math.abs(info.offset.x);
            const ay = Math.abs(info.offset.y);
            if (Math.max(ax, ay) < SWIPE_START) return;
            if (ax < ay * 1.5) { s.vertical = true; return; }
            anim.current?.stop();
            s.active = true;
            s.start = pos.get();
            s.from = info.offset.x;
          }
          pos.set(s.start - (info.offset.x - s.from) / (cardWidth() * 0.6));
        }}
        onPanEnd={(_, info) => {
          if (!drag.current.active) {
            setTimeout(() => { drag.current.moved = false; }, 0);
            return;
          }
          drag.current.active = false;
          pauseAuto();
          // 速さに応じて何枚か先まで回し、ばねで止める（最大3枚）
          const v = -info.velocity.x / (cardWidth() * 0.6);
          const fling = Math.max(-3, Math.min(3, v * 0.35));
          runTo(Math.round(pos.get() + fling), { ...SPRING, velocity: v });
          setTimeout(() => { drag.current.moved = false; }, 0);
        }}
        sx={{
          position: 'relative',
          // スマホは、下の名前とボタンまで最初の画面に収まるよう、残りの高さに合わせる（365px＝写真以外の高さ）
          height: { xs: 'clamp(180px, calc(100svh - 365px), 400px)', sm: 440, md: 560 },
          perspective: '1400px',
          touchAction: 'pan-y',
          cursor: 'grab',
          '&:active': { cursor: 'grabbing' },
          userSelect: 'none',
        }}
      >
        {images.map((src, i) => (
          <Card
            key={src}
            src={src}
            i={i}
            n={n}
            pos={pos}
            position={positions[i]}
            isCenter={i === index}
            isTouch={isTouch}
            onClick={() => {
              if (drag.current.moved) return;
              if (i === index) onOpen(i);
              else goToIndex(i);
            }}
          />
        ))}

        <IconButton aria-label="前の写真" onClick={() => step(-1)} sx={{ ...arrowSx, left: { xs: 4, md: 0 } }}>
          <ChevronLeftIcon />
        </IconButton>
        <IconButton aria-label="次の写真" onClick={() => step(1)} sx={{ ...arrowSx, right: { xs: 4, md: 0 } }}>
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
            onClick={() => goToIndex(i)}
            sx={{
              width: i === index ? 22 : 8,
              height: 8,
              borderRadius: 4,
              backgroundColor: i === index ? 'var(--hero-dot-active)' : 'var(--hero-dot)',
              transition: 'width 0.3s ease, background-color 0.3s ease',
              position: 'relative',
              // 見た目は小さいまま、指で押せる範囲を広げる
              '&::after': { content: '""', position: 'absolute', inset: '-16px -6px' },
              '&:hover': { backgroundColor: 'var(--hero-dot-active)' },
            }}
          />
        ))}
      </Box>
    </Box>
  );
};

export default PhotoCarousel;

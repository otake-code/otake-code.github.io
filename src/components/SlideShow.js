// src/components/SlideShow.js
import React, { useState, useEffect } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { useReducedMotion } from 'framer-motion';

/**
 * SlideShow コンポーネント
 * Props:
 *  - images: 画像のURL配列
 *  - positions: 画像ごとの object-position（縦長写真で見せたい位置）。省略時は中央
 *  - intervalTime: 切り替え間隔 (ミリ秒, デフォルト 7000)
 */
const FADE_MS = 1500;

const SlideShow = ({ images = [], positions = [], intervalTime = 7000 }) => {
  const reduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  // 表示した写真と次の写真だけ読み込む（最初に全部読まない）
  const [loaded, setLoaded] = useState(() => new Set([0, 1 % Math.max(images.length, 1)]));

  useEffect(() => {
    setLoaded((prev) => {
      const next = (currentIndex + 1) % images.length;
      if (prev.has(currentIndex) && prev.has(next)) return prev;
      return new Set([...prev, currentIndex, next]);
    });
  }, [currentIndex, images.length]);

  // 自動切り替え（動きを減らす設定のときは止める）
  useEffect(() => {
    if (reduceMotion || images.length < 2) return undefined;
    const timer = setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, intervalTime);
    return () => clearTimeout(timer);
  }, [currentIndex, images.length, intervalTime, reduceMotion]);

  return (
    <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {images.map((src, index) => {
        const active = index === currentIndex;
        if (!loaded.has(index)) return null;
        return (
          <Box
            key={src}
            component="img"
            src={src}
            alt=""
            aria-hidden="true"
            decoding="async"
            sx={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: positions[index] || 'center',
              opacity: active ? 1 : 0,
              // 表示中はごくゆっくり拡大（Ken Burns）
              transform: !reduceMotion && active ? 'scale(1.06)' : 'scale(1)',
              transition: reduceMotion
                ? `opacity ${FADE_MS}ms ease-in-out`
                : `opacity ${FADE_MS}ms ease-in-out, transform ${intervalTime + FADE_MS}ms linear`,
            }}
          />
        );
      })}

      {/* ドット（ページネーション） */}
      <Box
        sx={{
          position: 'absolute',
          bottom: '1.5rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          zIndex: 10,
        }}
      >
        {images.map((_, index) => {
          const active = index === currentIndex;
          return (
            <ButtonBase
              key={index}
              aria-label={`写真 ${index + 1} を表示`}
              aria-current={active ? 'true' : undefined}
              onClick={() => setCurrentIndex(index)}
              sx={{
                width: active ? 22 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: active ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.4)',
                transition: 'width 0.3s ease, background-color 0.3s ease',
                '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.75)' },
                '&.Mui-focusVisible': { outline: '2px solid #00e5ff', outlineOffset: 2 },
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
};

export default SlideShow;

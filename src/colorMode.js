// src/colorMode.js
import { createContext, useContext } from 'react';

export const ColorModeContext = createContext({ mode: 'dark', toggle: () => {} });
export const useColorMode = () => useContext(ColorModeContext);

// index.html のスクリプトが、保存済みの設定か端末の設定から data-theme を先に入れている
export const getInitialMode = () => {
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark';
};

export const saveMode = (mode) => {
  document.documentElement.setAttribute('data-theme', mode);
  try {
    localStorage.setItem('theme', mode);
  } catch (e) {
    // 保存できない環境では、その場の切り替えだけ行う
  }
};

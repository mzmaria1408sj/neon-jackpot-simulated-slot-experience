import { useState, useCallback, useEffect, useRef } from 'react';
const SFX_URLS = {
  spin: 'https://assets.mixkit.co/active_storage/sfx/2012/2012-preview.mp3', // Looping mechanical spin
  stop: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3', // Thud
  win_small: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3', // Ding
  win_big: 'https://assets.mixkit.co/active_storage/sfx/2020/2020-preview.mp3', // Jackpot bells
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3', // UI click
};
export function useAudio() {
  const [isMuted, setIsMuted] = useState(() => {
    const saved = localStorage.getItem('game_muted');
    return saved === 'true';
  });
  const audios = useRef<Record<string, HTMLAudioElement>>({});
  useEffect(() => {
    // Preload sounds
    Object.entries(SFX_URLS).forEach(([key, url]) => {
      const audio = new Audio(url);
      if (key === 'spin') audio.loop = true;
      audios.current[key] = audio;
    });
    return () => {
      Object.values(audios.current).forEach(a => {
        a.pause();
        a.currentTime = 0;
      });
    };
  }, []);
  const play = useCallback((key: keyof typeof SFX_URLS) => {
    if (isMuted) return;
    const audio = audios.current[key];
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {}); // Handle browser autoplay restrictions
    }
  }, [isMuted]);
  const stop = useCallback((key: keyof typeof SFX_URLS) => {
    const audio = audios.current[key];
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
  }, []);
  const toggleMute = useCallback(() => {
    setIsMuted(prev => {
      const next = !prev;
      localStorage.setItem('game_muted', String(next));
      if (next) {
        Object.values(audios.current).forEach(a => a.pause());
      }
      return next;
    });
  }, []);
  return { play, stop, isMuted, toggleMute };
}
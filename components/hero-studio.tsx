'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function HeroStudio() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const film = video.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      if (reduced.matches) film.pause();
      else void film.play().catch(() => setPlaying(false));
    };
    sync();
    reduced.addEventListener('change', sync);
    return () => reduced.removeEventListener('change', sync);
  }, []);

  return <>
    <video className="hero-film" ref={video} aria-hidden="true" muted playsInline loop
      preload="none" poster="/video/aurora.jpg" src="/video/aurora.mp4"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      onError={() => setFailed(true)} />
    {!failed && <button type="button" className="hero-playback"
      aria-label={playing ? 'Pause background video' : 'Play background video'}
      onClick={() => {
        const film = video.current!;
        if (film.paused) void film.play().catch(() => setPlaying(false));
        else film.pause();
      }}>
      {playing ? <Pause size={18}/> : <Play size={18}/>}
    </button>}
  </>;
}

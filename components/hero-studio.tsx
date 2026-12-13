'use client';

import { useEffect, useRef } from 'react';

export default function HeroStudio() {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const film = video.current!;
    const page = film.closest('main')!;
    const hero = page.querySelector<HTMLElement>('.commission')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let target = 0;
    let progress = 0;
    let last = 0;

    // Queue only the most recent frame while the decoder is busy.
    function seek() {
      if (film.seeking || !Number.isFinite(film.duration)) return;
      const time = Math.min(film.duration - 0.05, progress < 1
        ? progress * 6.6
        : 6.6 + (progress - 1) * 2.8);
      if (Math.abs(film.currentTime - time) > 0.016) film.currentTime = time;
    }
    function draw(now: number) {
      const dt = Math.min(64, now - last);
      last = now;
      progress += (target - progress) * (1 - Math.exp(-dt / 75));
      if (Math.abs(progress - target) < .001) progress = target;
      page.style.setProperty('--travel', String(Math.min(1, progress)));
      page.style.setProperty('--arrival', String(Math.max(0, progress - 1)));
      seek();
      frame = progress === target ? 0 : requestAnimationFrame(draw);
    }
    function update() {
      if (reduced.matches) {
        cancelAnimationFrame(frame);
        frame = progress = target = 0;
        page.style.removeProperty('--travel');
        page.style.removeProperty('--arrival');
        if (film.hasAttribute('src')) {
          film.removeAttribute('src');
          film.load();
        }
        return;
      }
      if (!film.hasAttribute('src')) film.src = '/video/aurora-scroll.mp4';
      const distance = Math.max(0, -page.getBoundingClientRect().top);
      const transition = hero.offsetHeight * .78;
      const remaining = Math.max(1, page.offsetHeight - innerHeight - transition);
      target = Math.min(1, distance / transition) +
        Math.min(1, Math.max(0, distance - transition) / remaining);
      if (!frame) frame = requestAnimationFrame(draw);
    }
    const resize = new ResizeObserver(update);
    resize.observe(page);
    film.addEventListener('loadedmetadata', seek);
    film.addEventListener('seeked', seek);
    reduced.addEventListener('change', update);
    window.addEventListener('scroll', update, {passive:true});
    update();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      film.removeEventListener('loadedmetadata', seek);
      film.removeEventListener('seeked', seek);
      reduced.removeEventListener('change', update);
      window.removeEventListener('scroll', update);
    };
  }, []);

  return <div className="film-layer" aria-hidden="true">
    <video className="hero-film" ref={video} muted playsInline preload="auto" poster="/video/aurora.jpg" />
  </div>;
}

'use client';

import { useEffect, useRef } from 'react';

const SESSION_KEY = 'unsloppy:intro:v1';

export default function BrandReveal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const dismissRef = useRef<() => void>(() => {});

  useEffect(() => {
    const dialog = dialogRef.current;
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!dialog || !video || motion.matches) return;
    try { if (sessionStorage.getItem(SESSION_KEY)) return; } catch { /* Storage may be disabled. */ }

    let closing = false;
    let fadeTimer: ReturnType<typeof setTimeout>;
    const previousOverflow = document.body.style.overflow;
    const dismiss = () => {
      if (closing) return;
      closing = true;
      video.pause();
      dialog.dataset.closing = 'true';
      fadeTimer = setTimeout(() => {
        dialog.close();
        document.body.style.overflow = previousOverflow;
      }, motion.matches ? 0 : 250);
    };
    dismissRef.current = dismiss;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    video.src = window.matchMedia('(max-width: 600px)').matches
      ? '/brand/unsloppy-intro-vertical.mp4'
      : '/brand/unsloppy-intro-widescreen.mp4';
    video.playbackRate = 1.5;
    void video.play().catch(dismiss);
    // A slow connection must never leave the visitor waiting for the site.
    const deadline = setTimeout(dismiss, 4500);
    const remember = () => {
      try { sessionStorage.setItem(SESSION_KEY, 'seen'); } catch { /* Optional enhancement. */ }
    };
    video.addEventListener('playing', remember, { once: true });
    motion.addEventListener('change', dismiss);
    return () => {
      clearTimeout(deadline);
      clearTimeout(fadeTimer);
      video.removeEventListener('playing', remember);
      motion.removeEventListener('change', dismiss);
      video.pause();
      dialog.close();
      delete dialog.dataset.closing;
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return <dialog ref={dialogRef} className="brand-intro" aria-label="Welcome to Unsloppy"
    onCancel={(event) => { event.preventDefault(); dismissRef.current(); }}>
    <video ref={videoRef} className="brand-intro-video" muted playsInline preload="none"
      aria-hidden="true" onEnded={() => dismissRef.current()} onError={() => dismissRef.current()} />
    <button type="button" className="brand-intro-skip" onClick={() => dismissRef.current()}>Skip intro <span aria-hidden="true">↗</span></button>
  </dialog>;
}

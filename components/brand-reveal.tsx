'use client';
import { useRef, useState } from 'react';
import { Play } from 'lucide-react';

export default function BrandReveal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  function play() {
    const clip = video.current;
    if (!clip) return;
    setFailed(false);
    dialog.current?.showModal();
    const layout = matchMedia('(orientation: portrait)').matches ? 'vertical' : 'widescreen';
    clip.src = '/brand/unsloppy-premium-' + layout + '-with-sound.mp4';
    void clip.play().catch(() => {
      if (dialog.current?.open && clip.error) setFailed(true);
    });
  }

  return <>
    <button className="film-trigger" type="button" onClick={play} aria-haspopup="dialog">
      <Play size={14} fill="currentColor" aria-hidden="true"/> Play intro <span>0:06</span>
    </button>
    <dialog ref={dialog} className="brand-intro" aria-label="Unsloppy logo film"
      onClose={() => video.current?.pause()}>
      <video ref={video} className="brand-intro-video" playsInline controls preload="none"
        onEnded={() => dialog.current?.close()} onError={() => setFailed(true)} />
      {failed && <p role="alert">The film couldn’t load. Close and try again.</p>}
      <button type="button" className="brand-intro-skip" onClick={() => dialog.current?.close()}>Close ✕</button>
    </dialog>
  </>;
}

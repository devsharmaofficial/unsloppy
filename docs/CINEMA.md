# Cinematic homepage

The homepage uses a self-hosted, muted 12-second film, a native sticky section, and CSS perspective transforms driven by Motion's `useScroll` and `useTransform`. The video pulls back into a tilted frame, revealing a short statement before the creative task section. Scrolling remains native; links can skip the sequence.

## Open-source research

- Used: [Motion](https://github.com/motiondivision/motion), MIT; already a project dependency. [Scroll API](https://motion.dev/docs/react-use-scroll).
- Reviewed: [Drei](https://github.com/pmndrs/drei) for WebGL scene helpers. This reveal uses DOM perspective, so it does not need an additional WebGL canvas.
- Reviewed: [React Bits](https://github.com/DavidHDev/react-bits) for interactive component references. No code copied from this repository.

## Footage

Pexels video 8251885, found through the [paint-mixing video collection](https://www.pexels.com/search/videos/paint%20mixing/). Source: https://videos.pexels.com/video-files/8251885/8251885-uhd_3840_2160_24fps.mp4

Used under the [Pexels license](https://www.pexels.com/license/). This is stock footage illustrating hands-on creative work, not footage of an Unsloppy creator. Local derivatives: `public/video/craft-desktop.mp4`, `craft-mobile.mp4`, `craft-poster.jpg`. Audio removed; H.264, fast-start MP4; desktop 1600px and mobile 800px wide. Encoder is a build tool under the workspace `work` directory, not a runtime dependency.

Reduced-motion preferences show a still, remove the extended scroll section, and disable perspective motion. Video pauses outside the section and in hidden tabs. The visible pause/play control also handles autoplay rejection. A poster stays available when video cannot play.

Browser checks: desktop/tablet rendering, mobile 390px layout with no horizontal overflow, correct mobile video selection, pause/resume controls, and scroll-linked perspective reveal. TypeScript and production build checked. No field performance benchmark or full automated design-skill gate is claimed.

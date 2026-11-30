# Unsloppy product film

## Preview

Open `public/video/unsloppy-product-film.html` in a browser, or visit `/video/unsloppy-product-film.html` while the site is running. Click **Play the film** to begin; browser audio is opt-in through **Sound off**.

## Story, 37 seconds

| Time | Scene | Message | Motion and sound |
| --- | --- | --- | --- |
| 0–7s | Licensed creative footage, full bleed | “Almost you.” | Slow footage, warm light, low pulse enters |
| 7–12s | Handwritten paper | The feeling isn’t there yet | Paper and handwritten note, chime accent |
| 12–18s | Creator profile card | A person who gets it | Card floats gently, pulse gains a layer |
| 18–25s | Three distinct creative frames | A little less generic | Staggered frame reveal, soft percussive pulse |
| 25–30s | Unsloppy flower mark | Your idea. Your person. | Mark rises gently, warm harmonic resolve |
| 30–37s | Brand end card | Bring your little thing | Final invitation and URL, cadence resolves |

## Creative direction

Built around Unsloppy’s idea: make small creative work feel personal, by helping people find a person whose taste fits. The pacing moves from “almost right” to a human match, then closes with one clear invitation. It uses the existing Fraunces and DM Sans files, the site palette, real local project footage and a custom SVG companion mark.

Motion favors slow camera-like scale, opacity, and transform with restrained stagger. The film uses fine film grain, warm gradients, and gentle light. It adapts to mobile, honors reduced-motion preferences, and has no automatic sound. The original footage is under the Pexels license; see `CINEMA.md` for source details.

## Sound

The soundtrack is synthesized in-browser with the Web Audio API: a soft sub pulse, subtle triangle percussion, and sparse high chimes. No external music or effects are bundled. Playback requires an explicit user gesture, and the sound button toggles audio at any point.

## Export

This is an editable, self-contained browser film. To create a social or presentation MP4, capture the film at 1920×1080 and 24fps with browser screen recording, or use a machine with FFmpeg to record the rendered page and system audio. The workspace environment currently has no FFmpeg binary, so an encoded MP4 is not included in this package.

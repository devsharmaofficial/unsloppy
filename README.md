# Unsloppy

Interactive creative marketplace preview built with React 19, TypeScript, Vinext, Motion, and React Three Fiber.

## Run

Use Node 22.13+ and pnpm 11.25.0:

```sh
pnpm install
pnpm dev
pnpm build
pnpm typecheck
```

## Routes

Home, creator discovery, creator profiles, saved creators, five-step brief builder, workspace, project details, how it works, creator onboarding, and help.

## Architecture

- `app/`: route entry points and design tokens/styles.
- `components/`: shared interface and feature components.
- `lib/marketplace.ts`: typed domain model and explicitly fictional profiles.
- `components/store.tsx`: versioned, validated browser-local persistence.
- `lib/files.ts`: local IndexedDB reference attachments.
- `docs/RESEARCH.md`: research sources and production architecture roadmap.

## Current boundary

This is a functional frontend preview. Creators and prices are illustrative. Briefs, references, favorites, and profile drafts stay in the browser. No live accounts, creator messaging, bookings, or payments. Export important briefs and retain original reference files.

## Verification

Production build and TypeScript checks passed after the visual polish pass. Browser verification covered the complete five-step brief flow through saving, persistence across navigation/reload, multiword creator search, and mobile navigation. Visual checks covered the homepage and brief flow at 1440px, plus homepage, brief choices, discovery, creator profile, workspace and creator onboarding at 390px. A photo-illustration class collision found during mobile inspection was fixed and rechecked.

The build retains framework warnings about Lucide import optimization, route classification, and the lazy-loaded Three.js bundle size. No production performance claim is made. Publication was previously blocked by automatic approval review pending explicit user authorization to synchronize source to Sites; this update remains local.

## Visual polish

The shared material system is in `app/polish.css`, with lightweight illustrated task objects and a responsive brief companion in `components/craft-illustration.tsx`. Gradients, lighting, depth, tactile button feedback and consistent focus states extend across the website. Motion respects reduced-motion settings; the homepage artwork also has a pause control.

Design references reviewed: [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [React Bits](https://github.com/DavidHDev/react-bits), and [Magic UI](https://github.com/magicuidesign/magicui). Local UI UX Pro Max, design-taste, animation and Emil design-engineering guidance informed the implementation. The new material illustrations are custom CSS/SVG; no component code or new dependency was copied from those repositories.

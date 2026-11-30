# Unsloppy: research and implementation decisions

Research date: 27 November 2026. This document separates evidence from design recommendations. It does not claim that a particular framework or skill is universally the best.

## Product hypothesis

Unsloppy helps people get small creative tasks finished by someone whose style they like. The differentiator to test is a short brief, a small set of relevant creators, clear scope, and an easy repeat order. This is a hypothesis, not established market demand.

Packaged freelance work already exists. [Upwork Project Catalog](https://support.upwork.com/hc/en-us/articles/10408677826963-What-is-Project-Catalog-on-Upwork) offers predefined projects with prices, timelines, and deliverables. Unsloppy therefore needs to reduce the work of choosing and briefing someone; simply offering small services is insufficient differentiation.

Recommended first flow: choose the task → explain the desired change → choose a style → review a suitable creator and scope → save the brief. Preserve answers when moving backward. Show one decision at a time, a visible progress indicator, concise labels, and specific errors. Keep the full brief reviewable before any future payment.

A creator's relevant work should be more prominent than broad skill lists. Initial creator selection should use paid sample tasks. Avoid invented ratings, testimonials, verification badges, or live availability. In this first version, example profiles must be identified as examples.

## Skills and libraries reviewed

| Source | Relevant contribution | Application to Unsloppy |
| --- | --- | --- |
| [Vercel's official agent skills](https://github.com/vercel-labs/agent-skills) and [React best practices](https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices) | React performance guidance, including bundle splitting, parallel independent work, and versioned local storage | Keep heavy 3D code out of the initial route bundle; isolate browser persistence behind a typed adapter; avoid unnecessary state subscriptions |
| [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Searchable layout, typography, accessibility, and interaction recommendations | Use its usability checks rather than applying a generic preset verbatim; the installed local version is available for this build |
| [Motion](https://github.com/motiondivision/motion) and [accessibility guidance](https://motion.dev/docs/react-accessibility) | Interruptible React transitions and reduced-motion support | Animate step transitions and confirmation feedback; honor the user's motion setting; keep reading and editing surfaces stable |
| [React Three Fiber](https://github.com/pmndrs/react-three-fiber) and [performance guidance](https://r3f.docs.pmnd.rs/advanced/scaling-performance) | React renderer for Three.js; on-demand rendering and resource reuse | Use one decorative hero scene, a static fallback, bounded pixel ratio, and no essential content inside WebGL |

The recommended implementation uses the supplied React/TypeScript/Vinext Sites starter to keep publication compatible with its Cloudflare build integration. The design system should own colors, spacing, typography, borders, and motion tokens. Separate route components, shared UI, domain types, sample data, and persistence; do not couple presentation components directly to future payment APIs.

## Visual and interaction direction

Use a warm paper background, dark readable text, a strong red action color, large expressive headings, and restrained texture. Place dimensional material and motion in a few memorable moments. Functional screens should remain quiet and legible. Grain must not reduce text contrast. The visual direction is an original design recommendation, not a claim derived from market research.

For 3D, render only when needed and stop work when the scene is not visible. React Three Fiber documents `frameloop="demand"` for scenes that can rest. Reuse geometry and materials, limit scene complexity, and show the fallback when WebGL is unavailable. [R3F performance guidance](https://r3f.docs.pmnd.rs/advanced/scaling-performance)

Respect reduced motion for both CSS and JavaScript animation. Keep motion optional rather than relying on it to explain the interface. WCAG's animation-from-interactions criterion is Level AAA; following this recommendation alone does not establish overall WCAG compliance. [W3C guidance](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

## First-version boundary

The first version is an interactive product demonstration with sample creators and browser-local project data. Local saving is not account creation, a sent message, a submitted job, a booking, or a payment. Data does not sync between devices. The interface must describe the result of each action accurately.

Do not display a successful payment or imply a creator received work when no service is connected. Do not ask for card data in a simulated checkout. Clearly distinguish selected attachment metadata from an actual uploaded file.

## Production architecture to add after validation

| Concern | Recommended design |
| --- | --- |
| Identity | Managed authentication; buyer, creator, and administrator roles; server-side session validation |
| Data | Relational records for users, creator profiles, service packages, briefs, orders, messages, attachments, deliveries, revisions, and payment events; schema migrations and backups |
| Authorization | Check membership/ownership for every order, message, file, and delivery read or write. Never trust an identifier or client-side route guard alone. [OWASP object authorization guidance](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/) |
| Uploads | Private object storage; short-lived upload/download URLs; file size/type checks, randomized keys, malware scanning, and explicit retention/deletion. Presigned URLs grant temporary access without making a bucket public. [AWS presigned URL documentation](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) |
| Messaging | Store messages under an authorized order; paginate; use server timestamps and rate limits. Add realtime delivery only after durable message writes work reliably |
| Payments | Evaluate Stripe Connect for supported operating countries and account eligibility. Use hosted or embedded onboarding. Confirm merchant responsibilities, charge type, fees, refunds, and dispute handling before choosing the integration. [Stripe marketplace guide](https://docs.stripe.com/connect/marketplace), [charge types](https://docs.stripe.com/connect/charges) |
| Payment integrity | Verify webhook signatures, deduplicate event IDs, use idempotency keys, and advance order payment state from verified provider events rather than browser redirects |
| Operations | Explicit order state transitions, delivery and revision limits, cancellation/refund rules, audit events, and a private support/admin queue |
| Trust | Creator portfolio review and paid skills assessment; separate identity/payment verification from skill review. Add reporting, moderation, and review eligibility based on completed orders |

Creator payout verification does not prove manual authorship or creative quality. The human-work policy needs a defined tool policy, source/process evidence where appropriate, customer reporting, and enforcement. Do not promise detector evasion: Turnitin states its AI writing detector can misidentify both human and AI writing. [Turnitin guidance](https://guides.turnitin.com/hc/en-us/articles/22774058814093-Using-the-AI-Writing-Report)

For academic submissions and applications, provide coaching or editing only within the destination's authorship rules. Human ghostwriting does not automatically satisfy a requirement that the applicant or student produce the work themselves.

## What to validate before scaling

Run a small paid pilot and measure actual use of deliveries, revision frequency, time spent briefing, creator earnings per hour, support cost per order, and full-price repeat purchases. These observations should determine launch categories, package limits, and pricing. No market-size or willingness-to-pay estimate has been established by this research.

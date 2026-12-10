# Project memory

## Product intent & audience

- Premium, cinematic Indian (Odia) wedding invitation web app — not a landing page; meant to be shared with friends/family.
- Guest-facing experience flow: envelope intro (tap wax seal → cinematic reveal) → hero → full invitation site. Music starts only after user interaction; visible Skip Intro always available.
- Wedding data (names, dates, venues, events, images, family details) is centralized in a single settings file so the site is reusable for other weddings.

## Brand personality & voice

- Royal, warm, emotional, culturally rooted in Odisha traditions (Jagannath invocation "॥ ଜୟ ଜଗନ୍ନାଥ ॥", pattachitra-style motifs).
- Elegant and premium; never childish, generic, or template-like.
- Bilingual: Odia script + English, with a one-tap language toggle on the traditional invitation card.

## Visual design & UX direction

- Palette: deep burgundy, gold shimmer accents, ivory/parchment surfaces.
- Typography: script/gold-shimmer names as hero centerpiece; proper Odia-script fonts for Odia content.
- Signature motifs: floating petals + golden particles on one lightweight ambient canvas (pauses on hidden tab), ornamental/pattachitra-style borders, wax-seal envelope intro with 3D flap animation.
- Sections: parallax hero, traditional invitation, live countdown (rolling numbers → celebratory state after date), configurable ceremony cards (Nirbandha, Mangana, Barajatri, Bahaghara, Reception — not all required), venue, gallery + swipe lightbox, RSVP + wishes wall, share bar (WhatsApp/Calendar/copy-link) + floating WhatsApp button, closing thank-you.
- Animation: Framer Motion + GSAP (code-split); scroll-triggered reveals, cinematic transitions; respects `prefers-reduced-motion`; avoid bounce/spin/flash.
- Mobile-first: tested down to 320px; no horizontal scroll, no overflow, large touch targets, floating music control, countdown responsive at small widths.

## Decisions, constraints & rationale

- Stack: Vite + React + TypeScript + Tailwind + Framer Motion + GSAP (split into its own chunk for fast mobile first paint) + Lucide icons; `@/` path alias for imports.
- Music: synthesized soft flute/shehnai-style instrumental via Web Audio API — avoids external audio files, autoplay failures, and licensing issues; smooth across navigation with play/pause + mute toggle.
- RSVP and blessings wall persist to Supabase (real backend configured — guests see each other's wishes).
- Each ceremony has its own venue + Google Maps directions; events are configurable per family.
- Build and typecheck pass.

## Open questions & assumptions

- Real wedding details (names, dates, muhurat, venues, photos, family names) are realistic placeholders pending replacement in the settings file.
- Visual testing at phone sizes wasn't possible in this environment; user should verify on-device (esp. countdown, RSVP wall, envelope flow).
- Sample gallery images are temporary; final wedding photos to be supplied.
- Exact Odia family customs/ritual list not assumed; event lineup editable per family.
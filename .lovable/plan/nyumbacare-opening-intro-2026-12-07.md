# NyumbaCare opening intro

## Build
- Add a cinematic, full-screen opening splash to the home page using the existing villa image, NyumbaCare logo, and approved tagline.
- Reveal the brand briefly, then transition into the existing home page; provide an accessible Skip control and keyboard shortcut.
- Play once per browser visit, keep audio opt-in, and bypass the intro for reduced-motion visitors.
- Verify the intro, skip path, repeat-visit behavior, and mobile layout in the preview.

## Technical details
- Keep the splash isolated in a small home-page component and use session-only storage for its once-per-visit flag.
- Use semantic theme tokens and reduced-motion CSS; add focused coverage for the intro’s persistence and motion-preference rules.

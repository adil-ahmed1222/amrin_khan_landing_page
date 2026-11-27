## Application conventions
- Keep TanStack Start routing and Tailwind v4 CSS-first semantic tokens; the project runtime does not support alternate routing or v3 theme configuration.
- Centralize copy and destinations in src/data/content.ts and typed photography slots in src/data/images.ts; use CampaignImage for responsive sources, decode/load measurement updates and error fallbacks.
- Use native window scrolling only; PageExperience coordinates the intro, NativeNavigation owns hash scrollIntoView with measured CSS header offsets, and reference-counted body overflow locks coordinate intro/menu to prevent scroll-engine and lock conflicts.
- Avoid section content-visibility, sticky craft pins and image clip/parallax effects because they destabilize scroll geometry; use visible-default one-time opacity/translate reveals. Paper shaders run at zero internal speed and advance through Framer’s clock.
- Scroll decoration uses MotionValues or ref writes, never per-frame React state; pause loops offscreen and mount development FPS instrumentation only when requested.
- Keep router default hash scrolling disabled because NativeNavigation owns anchor handling.
- Image reveals default to visible with a timed fail-open safeguard; fixed-aspect frames preserve geometry if observation or image loading fails.
- Keep appointment validation in a shared pure schema with concrete tests; persist a request only after that schema succeeds, and tell the visitor it was saved only when the Supabase insert succeeds.

- Essential couture CTAs explicitly use the shared liquid-metal variant, except the main header CTA which uses the outline variant; leave navigation and utility controls understated, and keep contextual sizing on its label to avoid doubled padding.

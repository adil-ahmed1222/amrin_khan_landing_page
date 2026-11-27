# Couture scroll performance
- [x] Restore native scrolling, remove height-skipping and pins, and verify the Collections heading.
- [x] Measure native baseline, then individually verify lightweight header, progress and hero motion.
- [x] Verify keyboard, wheel, touch, anchors, menu locks, photo visibility and development FPS diagnostics.
- [x] Profile baseline and remove costly scrolling paints and layout work.
- [x] Unify scroll updates, device-aware native scrolling and offscreen animation pausing.
- [x] Optimize delivered photos, static grain and below-fold rendering.
- [x] Verify scrolling, anchors, menus, reveals and development FPS diagnostics.

## Completed photography
- [x] Fix closed image reveals with visible defaults and safety fallback.
- [x] Centralize optimized photography and add distinct signature portraits.
- [x] Refine image framing, fallback, cropping and parallax without changing page structure.
- [x] Verify all photo slots, hover, carousel and scrolling at required widths.

## Native-scroll verification
- Removed Lenis input interception, section height-skipping, sticky previews/craft pins, image clip wipes/parallax, word-linked opacity, cursor and grain. No single historical sticking cause was isolated; these were interacting risk factors, not proven individual culprits.
- Kept passive frame-throttled header hide/show, solid 94% ivory header, MotionValue progress, simple fail-open reveals, visible-only hero Ken Burns, mobile horizontal snap and hover-only metal button motion. Hero parallax trial showed additional frame delays and was reverted; cursor and Lenis remain off.
- Wheel, keyboard, real dispatched touch events, anchor navigation, menu close/restore and mobile carousel passed. No horizontal overflow at 390/768/1024/1206/1440/1920; measured reduced-motion layout shift below 0.00005; 17 tests passed and build OK.
- Final warmed scroll: p95 16.8ms, maximum 33.3ms, zero frames above 50ms, zero long tasks and no zero-movement wheel steps. First traversal still recorded one long task; physical trackpad performance and perfect smoothness on all hardware remain unverified.
## Liquid action buttons
- [x] Apply the existing liquid-metal treatment to hero, header, mobile menu, atelier, appointment submission and mobile appointment actions.
- [x] Verify links, menu closure, form submission and sizing on desktop and mobile.

## Header precision
- [x] Refine announcement alignment, header-only outline action, navigation spacing and mobile logo positioning.
- [x] Verify requested widths, announcement dismissal and scrolled contrast.

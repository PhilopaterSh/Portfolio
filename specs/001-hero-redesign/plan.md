# Implementation Plan: Portfolio Hero Redesign

Derived from spec.md; preserves the approved decisions. Revision 2.

## Approach

1. **Backdrop asset (DEC-03, RSK-05)**: capture the live Argus Studio session
   terminal (welcome showcase `.studio-shell` after Run session) with puppeteer
   at 2x, save as `public/hero-backdrop.jpg` (JPEG q82, 106KB); render via an
   `<img>` with explicit width/height inside an aria-hidden wrapper plus a
   left-to-right dark scrim (gradient overlay) for legibility.
2. **Hero markup (FR-01..FR-06)**: keep rev 1's kicker/lockup/sub/CTA copy
   (DEC-01 display font and DEC-04 static lockup stay unchanged; DEC-02 keeps
   the accent on the last line only and the cyan CTA);
   replace the right portrait card and the live-session panel with the backdrop
   layer; stats become a floating container pinned bottom-right on desktop
   (static stacked row below the CTAs on <=900px); remove the unused image and
   panel imports/markup; every element carries FR-xx markers.
3. **About section (FR-07, DEC-05)**: add a portrait column to the existing
   `about-grid` with the profile image (explicit dimensions preserved) and the
   "Available for Work" badge; markup carries the FR-07 marker.
4. **Styles (NFR-01..NFR-03)**: hero becomes full-bleed relative section with
   the backdrop absolute layer; scrim gradient keeps left-side copy at AA
   contrast on the actual backdrop; ceiling/stack at 900px; panel and
   portrait-card hero rules removed; reduced-motion untouched (static layers).
5. **Tests (AS1..AS9)**: Hero.test.tsx updated (panel assertions replaced by
   backdrop assertions; stats/CTA/lockup kept); AboutSection.test.tsx added
   asserting the portrait + badge markers (FR-07); SEC-01 href scan retained.
6. **Goldfish gates**: check + handoff + converge must be green before commit;
   converge evidence covers Hero.tsx, AboutSection.tsx, and both test files.

## Verification strategy

- AS1..AS7 -> vitest assertions in Hero.test.tsx + AboutSection.test.tsx.
- NFR-01 -> puppeteer screenshots at 1440 and 390 widths, overflow probe.
- NFR-03 -> static backdrop, no motion props; reduced-motion CSS untouched.
- NFR-04 -> full local chain (prettier/eslint/tsc/vitest/build/knip/jscpd)
  before push; CI mirrors it.
- SEC-01/02 -> href scan test + local CV asset existence.

## Risks carried forward

- RSK-01/02 acknowledged: screenshot verification + encoded contrast value.
- RSK-03 stays out of scope.
- RSK-04 acknowledged: provenance comments remain part of FR-05.
- RSK-05 acknowledged: backdrop 106KB with explicit dimensions and scrim.

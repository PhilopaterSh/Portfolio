# Implementation Plan: Portfolio Hero Redesign

Derived from spec.md; preserves the approved decisions.

## Approach

1. **Fonts (DEC-01, NFR-02)**: extend the existing Google Fonts stylesheet link
   in index.html with Space Grotesk (500/600/700); Inter unchanged.
2. **Markup (FR-01..FR-06)**: rewrite the Hero.tsx title block: replace the
   Typewriter block (DEC-04) with kicker + three-line lockup + sub + CTA row +
   stats; add the live-session panel as a sibling (DEC-03). All new markup
   carries `FR-xx` / `NFR-xx` marker comments for goldfish converge.
3. **Styling (NFR-01, RSK-01/02)**: add hero-scoped classes in
   src/styles/hero.css (or base.css if hero classes already live there):
   display lockup with `letter-spacing: -0.04em`, accent span, kicker dot,
   button pair, stats row, panel chrome; the accent stays the owner cyan
   `#00F2FF` exactly once per element group (DEC-02); media query at 900px
   hides the panel and stacks; muted text raised to #b6c2d4.
4. **Copy (FR-03)**: sub-paragraph uses the existing positioning copy
   (web & network security, Digilians scholarship, HackerOne/Bugcrowd);
   stats carry provenance comments (RSK-04).
5. **Test (AS1..AS5)**: add src/components/Hero.test.tsx asserting the
   lockup lines, accent class, kicker, both CTAs (href), stats entries, and the
   panel presence; marker comments included for converge evidence.

## Verification strategy

- AS1..AS5 -> Hero.test.tsx (vitest + testing-library).
- AS6 (NFR-01) -> puppeteer screenshots at 1440 and 390 widths from the local
  preview build (manual visual check, recorded in the spec notes).
- NFR-03 -> grep reduced-motion block still present in base.css.
- NFR-04 -> the full local chain (prettier, eslint, tsc, vitest, build, knip,
  jscpd) before push; CI mirrors it.
- SEC-01/02 -> grep for secrets/external hosts in the new code; CV link exists
  under public/.

## Risks carried forward

- RSK-01 acknowledged: rhythm verified by the two screenshot widths.
- RSK-02 acknowledged: contrast value encoded in the style + testable class.
- RSK-03 stays out of scope (no scrollytelling work).
- RSK-04 stays acknowledged: provenance comments are part of the FR-05 marker
  block in Hero.tsx.

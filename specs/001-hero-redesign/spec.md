# Specification: Portfolio Hero Redesign

Derived from handoff.md. Preserve scope, identifiers, acceptance criteria,
decisions, and unresolved gates; do not re-interpret settled choices.

## User stories

- **US1**: as a visitor I read who Philopater is and what he does within one
  screen so that I can decide to explore (FR-01, FR-02, FR-03).
- **US2**: as a visitor I take exactly two actions - explore the work or
  download the CV (FR-04).
- **US3**: as a hiring reviewer I see three verifiable proof numbers at the
  hero's edge without scrolling (FR-05).
- **US4**: as a visitor I see a backdrop that is unique to this owner - a real
  Argus Studio session - instead of stock imagery (FR-06).
- **US5**: as a visitor scrolling to About I still meet the owner's face and
  availability badge (FR-07).

## Acceptance scenarios

- **AS1**: Given the home page loads, when the hero renders, then an H1 exists
  with exactly "Assess." / "Exploit." / "Report." and only "Report." carries
  the accent class (FR-01).
- **AS2**: Given the hero renders, then a kicker element shows the name + role
  micro-line with the dot marker (FR-02).
- **AS3**: Given the hero renders, then the sub-paragraph carries the
  positioning copy (web & network security, HackerOne/Bugcrowd) (FR-03).
- **AS4**: Given the hero renders, then exactly two CTAs exist: primary to the
  work route and ghost to the local CV PDF (FR-04, SEC-02).
- **AS5**: Given the hero renders, then three stat entries show 1,330h / 21 /
  4+ inside the floating stats container (FR-05).
- **AS6**: Given the hero renders, then the backdrop layer contains an image
  whose src includes hero-backdrop and the wrapper is aria-hidden with an empty
  alt; on <=900px the scrim strengthens and nothing overflows (FR-06, NFR-01).
- **AS7**: Given the About section renders, then the portrait image and the
  "Available for Work" badge are present there (FR-07).
- **AS8**: Given reduced motion, then no new animation runs (NFR-03).
- **AS9**: Given the full CI chain, then prettier/eslint/tsc/vitest/build/
  knip/jscpd pass (NFR-04).

## Success criteria

- All FR-xx/NFR-xx/SEC-xx markers present in Hero.tsx, AboutSection.tsx and
  their tests, asserted by vitest.
- goldfish converge maps every design key to an evidence marker (100%).
- No new dependencies in package.json (NFR-02).
- Backdrop JPEG <= 150KB and referenced with explicit dimensions (RSK-05).
- CV link resolves (SEC-02).

## Functional requirements

- FR-01: Three-line Space Grotesk display lockup, accent on the last line only.
- FR-02: Kicker micro-line with glowing dot.
- FR-03: Positioning sub-paragraph.
- FR-04: Dual CTA row (primary filled, ghost CV download).
- FR-05: Proof-stats row floating bottom-right on desktop, stacked on mobile.
- FR-06: Full-bleed dimmed Argus Studio backdrop, decorative and static.
- FR-07: Portrait photo + status badge relocated to the About section.

## Non-functional requirements

- NFR-01: responsive from 320px, no overflow, stack at <=900px.
- NFR-02: zero new dependencies; Space Grotesk is the only external stylesheet.
- NFR-03: reduced-motion respected (backdrop static).
- NFR-04: all existing gates stay green.

## Security requirements

- SEC-01: no secrets/tokens/external endpoints; the backdrop shows only
  simulated lab output already public on the Argus showcase.
- SEC-02: CV download path local and existing; links verified.

## Decisions

- DEC-01: Space Grotesk display + Inter body.
- DEC-02: single cyan accent, owner palette preserved (no mint).
- DEC-03: ownable visual = real Argus Studio screenshot as a full-bleed
  backdrop (rev 2 replaces the rev 1 CSS panel).
- DEC-04: static lockup replaces the Typewriter title block.
- DEC-05: portrait photo moves to the About section.

## Risks

- RSK-01: font-driven rhythm change (mitigated: hero-scoped sizing + screenshot
  verification at 1440/390).
- RSK-02: subtext contrast (mitigated: #b6c2d4, AA large-text).
- RSK-03: scrollytelling sections deferred out of scope.
- RSK-04: stats honesty enforced by provenance comments.
- RSK-05: backdrop weight (mitigated: 106KB JPEG + explicit dimensions + dark
  scrim, no layout shift).

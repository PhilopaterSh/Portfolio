# Specification: Portfolio Hero Redesign

Derived from handoff.md. Preserve scope, identifiers, acceptance criteria,
decisions, and unresolved gates; do not re-interpret settled choices.

## User stories

- **US1**: as a visitor I read who Philopater is and what he does within one
  screen so that I can decide to explore (FR-01, FR-02, FR-03).
- **US2**: as a visitor I take exactly two actions - explore the work or
  download the CV (FR-04).
- **US3**: as a hiring reviewer I see three verifiable proof numbers without
  scrolling (FR-05).
- **US4**: as a visitor I get a visual that is unique to this owner - the live
  session panel echoing his real tooling - instead of stock imagery (FR-06).

## Acceptance scenarios

- **AS1**: Given the home page loads, when the hero renders, then an H1 exists
  containing exactly "Assess." / "Exploit." / "Report." as three lines and only
  the "Report." line carries the accent class (FR-01).
- **AS2**: Given the hero renders, then a kicker element shows the name + role
  micro-line with the dot marker (FR-02).
- **AS3**: Given the hero renders, then a sub-paragraph carries the positioning
  copy (web & network security, HackerOne/Bugcrowd) (FR-03).
- **AS4**: Given the hero renders, then exactly two CTAs exist: a filled
  primary linking to the work section and a ghost linking to the local CV PDF
  path (FR-04, SEC-02).
- **AS5**: Given the hero renders, then three stat entries show 1,330h / 21 /
  4+ with their labels (FR-05).
- **AS6**: Given a desktop viewport, then the studio panel is visible; given
  <=900px, then the panel is hidden and the layout stacks without horizontal
  overflow (FR-06, NFR-01).
- **AS7**: Given the reduced-motion preference, then no new animation runs
  (NFR-03).
- **AS8**: Given the full CI chain, then prettier/eslint/tsc/vitest/build/
  knip/jscpd pass (NFR-04).

## Success criteria

- All FR-xx markers present in Hero.tsx and asserted by Hero.test.tsx.
- goldfish converge maps every design key to an evidence marker.
- No new dependencies in package.json (NFR-02).
- CV link resolves (SEC-02) and the file exists under public/.

## Functional requirements

- FR-01: Three-line Space Grotesk display lockup, accent on the last line only.
- FR-02: Kicker micro-line with glowing dot.
- FR-03: Positioning sub-paragraph.
- FR-04: Dual CTA row (primary filled, ghost CV download).
- FR-05: Proof-stats row with provenance comments.
- FR-06: CSS-only live-session panel, hidden below 900px.

## Non-functional requirements

- NFR-01: responsive from 320px, no overflow, stack at <=900px.
- NFR-02: zero new dependencies; fonts via a Google Fonts stylesheet link in index.html.
- NFR-03: reduced-motion respected (panel static).
- NFR-04: all existing gates stay green.

## Security requirements

- SEC-01: no secrets/tokens/external endpoints in the new code.
- SEC-02: CV download path local and existing; links verified.

## Decisions

- DEC-01: Space Grotesk display + Inter body.
- DEC-02: Single cyan accent, owner palette preserved (no mint).
- DEC-03: CSS-only studio panel (ownable visual, no assets).
- DEC-04: Static lockup replaces the Typewriter title block.

## Risks

- RSK-01: font-driven rhythm change (mitigated: hero-scoped sizing + screenshot
  verification at 1440/390).
- RSK-02: subtext contrast (mitigated: #b6c2d4, AA large-text).
- RSK-03: scrollytelling sections deferred out of scope.
- RSK-04: stats honesty enforced by provenance comments.

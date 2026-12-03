# Handoff: Portfolio Hero Redesign

> Generated from design.md (revision 1, owner-approved 2026-12-03). This file
> is an adapter between the approved design and goldfish-gate, not a second
> specification. Validate with: goldfish handoff handoff.md

## Problem and intended outcomes

Replace the generic Inter-only hero with the extracted MobileHackingLab
anatomy on the owner's own design system. Success is observable: the rendered
hero shows a three-line Space Grotesk lockup with a single cyan accent, a
kicker line, a positioning paragraph, exactly two CTAs, three proof stats, and
the studio session panel - all asserted by the component test.

## In scope and out of scope

- In scope: Hero.tsx, its styles, the font link, one test file.
- Out of scope: other sections, theme system, routing, resume.json/CV
  pipelines, scrollytelling "Dissected" sections.

## User journeys and behavior

Primary flow matches spec US1-US4: kicker -> lockup -> sub -> CTAs -> stats,
panel at desktop right. Errors: CV link 404 must not occur (SEC-02); narrow
viewports must not overflow (NFR-01).

## Acceptance criteria

- AS1-AS7 in spec.md: lockup lines + accent, kicker, sub, two CTAs, stats,
  panel visibility at desktop vs <=900px, reduced motion untouched.
- Full gate chain green (NFR-04).

## Functional requirements

- FR-01: Three-line display lockup (Space Grotesk 700, tight tracking, last
  line accent).
- FR-02: Kicker micro-line with glowing dot.
- FR-03: Positioning sub-paragraph.
- FR-04: Dual CTA row (filled primary + ghost CV download).
- FR-05: Proof-stats row with provenance comments.
- FR-06: CSS-only live-session panel hidden below 900px.

## Constraints and quality attributes

### Non-functional requirements

- NFR-01: responsive 320px+, no overflow, stack at <=900px
- NFR-02: zero new dependencies, fonts via existing link
- NFR-03: reduced-motion respected
- NFR-04: existing gates stay green

## Security requirements

- SEC-01: no secrets/tokens/external endpoints in new code
- SEC-02: CV download path local and existing

## Approved decisions

- DEC-01: Space Grotesk display + Inter body
- DEC-02: single cyan accent, no mint copy
- DEC-03: CSS-only studio panel (no stock/asset dependency)
- DEC-04: static lockup replaces the Typewriter block

## Traceability Key

| Key    | Statement                                                                     |
| ------ | ----------------------------------------------------------------------------- |
| FR-01  | Three-line Space Grotesk display lockup, accent on the last line only         |
| FR-02  | Kicker micro-line with glowing dot                                            |
| FR-03  | Positioning sub-paragraph                                                     |
| FR-04  | Dual CTA row (filled primary + ghost CV download)                             |
| FR-05  | Proof-stats row with provenance comments                                      |
| FR-06  | CSS-only live-session panel, hidden below 900px                               |
| NFR-01 | Responsive from 320px, no overflow, stack at <=900px                          |
| NFR-02 | Zero new dependencies; fonts via a Google Fonts stylesheet link in index.html |
| NFR-03 | Reduced-motion preference respected; the panel is static                      |
| NFR-04 | All existing build/test gates stay green                                      |
| SEC-01 | No secrets, tokens, or external endpoints in the new code                     |
| SEC-02 | CV download path local and existing; links verified                           |
| DEC-01 | Space Grotesk display + Inter body                                            |
| DEC-02 | Single cyan accent, owner palette preserved (no mint copy)                    |
| DEC-03 | CSS-only studio panel (ownable visual, no asset dependency)                   |
| DEC-04 | Static lockup replaces the Typewriter title block                             |
| RSK-01 | Font-driven vertical rhythm change                                            |
| RSK-02 | Muted subtext contrast                                                        |
| RSK-03 | Scrollytelling sections deferred out of scope                                 |
| RSK-04 | Stats honesty enforced by provenance comments                                 |

## Risks and open questions

- RSK-01: rhythm change - accepted, owner Philopater, gate = two screenshot widths, until merge.
- RSK-02: contrast - accepted, owner Philopater, gate = #b6c2d4 encoded, until visual verification.
- RSK-03: scrollytelling - deferred, owner Philopater, gate = future separate spec, until requested.
- RSK-04: stats honesty - accepted, owner Philopater, gate = provenance comments in Hero.tsx, until numbers change.

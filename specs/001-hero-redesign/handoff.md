# Handoff: Portfolio Hero Redesign

> Generated from design.md (revision 2, owner-approved 2026-12-03). This file
> is an adapter between the approved design and goldfish-gate, not a second
> specification. Validate with: goldfish handoff handoff.md

## Problem and intended outcomes

Rev 1 kept the old shell, so the owner judged the redesign invisible. Rev 2
completes the MHL-style transformation: full-bleed hero with a real Argus
Studio session backdrop (the ownable visual), floating proof stats, the CSS
panel removed, and the portrait relocated to About. Success is observable: the
rendered hero shows the backdrop layer, the lockup with a single cyan accent,
the kicker, the sub, exactly two CTAs, floating stats; About shows the portrait
and badge.

## In scope and out of scope

- In scope: Hero.tsx, AboutSection.tsx, hero/about styles, the backdrop asset,
  and the component tests.
- Out of scope: other sections, theme system, routing, resume.json/CV
  pipelines, scrollytelling "Dissected" sections.

## User journeys and behavior

Primary flow matches spec US1-US5: kicker -> lockup -> sub -> CTAs -> floating
stats; About carries the portrait. Errors: CV link 404 must not occur
(SEC-02); narrow viewports must not overflow (NFR-01).

## Acceptance criteria

- AS1-AS9 in spec.md: lockup + accent, kicker, sub, two CTAs, stats, backdrop
  contract, About portrait + badge, reduced motion untouched, full gate chain
  green.

## Functional requirements

- FR-01: Three-line display lockup (Space Grotesk 700, tight tracking, last
  line accent).
- FR-02: Kicker micro-line with glowing dot.
- FR-03: Positioning sub-paragraph.
- FR-04: Dual CTA row (filled primary + ghost CV download).
- FR-05: Proof-stats floating bottom-right on desktop, stacked on mobile.
- FR-06: Full-bleed dimmed Argus Studio backdrop, decorative and static.
- FR-07: Portrait photo + status badge relocated to the About section.

## Constraints and quality attributes

### Non-functional requirements

- NFR-01: responsive 320px+, no overflow, stack at <=900px
- NFR-02: zero new dependencies, Space Grotesk is the only external stylesheet
- NFR-03: reduced-motion respected
- NFR-04: existing gates stay green

## Security requirements

- SEC-01: no secrets/tokens/external endpoints in new code; the backdrop shows
  only simulated lab output already public on the Argus showcase
- SEC-02: CV download path local and existing

## Approved decisions

- DEC-01: Space Grotesk display + Inter body
- DEC-02: single cyan accent, no mint copy
- DEC-03: ownable visual = real Argus Studio screenshot as a full-bleed
  backdrop (rev 2 replaces the rev 1 CSS panel)
- DEC-04: static lockup replaces the Typewriter block
- DEC-05: portrait photo moves to the About section

## Traceability Key

| Key    | Statement                                                              |
| ------ | ---------------------------------------------------------------------- |
| FR-01  | Three-line Space Grotesk display lockup, accent on the last line only  |
| FR-02  | Kicker micro-line with glowing dot                                     |
| FR-03  | Positioning sub-paragraph                                              |
| FR-04  | Dual CTA row (filled primary + ghost CV download)                      |
| FR-05  | Proof-stats row: floating bottom-right on desktop, stacked on mobile   |
| FR-06  | Full-bleed dimmed Argus Studio backdrop, decorative and static         |
| FR-07  | Portrait photo + status badge relocated to the About section           |
| NFR-01 | Responsive from 320px, no overflow, stack at <=900px                   |
| NFR-02 | Zero new dependencies; Space Grotesk is the only external stylesheet   |
| NFR-03 | Reduced-motion respected; backdrop and panel-free hero are static      |
| NFR-04 | All existing build/test gates stay green                               |
| SEC-01 | No secrets, tokens, or external endpoints in the new code              |
| SEC-02 | CV download path local and existing; links verified                    |
| DEC-01 | Space Grotesk display + Inter body                                     |
| DEC-02 | Single cyan accent, owner palette preserved (no mint copy)             |
| DEC-03 | Ownable visual = real Argus Studio screenshot as a full-bleed backdrop |
| DEC-04 | Static lockup replaces the Typewriter title block                      |
| DEC-05 | Portrait photo moves to the About section                              |
| RSK-01 | Font-driven vertical rhythm change                                     |
| RSK-02 | Muted subtext contrast                                                 |
| RSK-03 | Scrollytelling sections deferred out of scope                          |
| RSK-04 | Stats honesty enforced by provenance comments                          |
| RSK-05 | Backdrop adds first-paint weight (106KB JPEG)                          |

## Risks and open questions

- RSK-01: rhythm change - accepted, owner Philopater, gate = two screenshot widths, until merge.
- RSK-02: contrast - accepted, owner Philopater, gate = #b6c2d4 encoded, until visual verification.
- RSK-03: scrollytelling - deferred, owner Philopater, gate = future separate spec, until requested.
- RSK-04: stats honesty - accepted, owner Philopater, gate = provenance comments in Hero.tsx, until numbers change.
- RSK-05: backdrop weight - accepted, owner Philopater, gate = 106KB JPEG with explicit dimensions, until a lighter capture replaces it.

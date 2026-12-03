# Design: Portfolio Hero Redesign (MobileHackingLab-inspired anatomy)

> Status: **APPROVED** - revision 2 - approver: **Philopater Shenouda (owner)** -
> directives: chat 2026-12-03 "extract these features..." (rev 1) and
> "نفذ شكل التصميم الافضل... اتبع goldfish-gate" (rev 2: full-bleed
> transformation; rev 1 felt too subtle per the owner's own review).

## Problem and intended outcomes

Revision 1 ported the MHL anatomy but kept the old shell (right-side portrait
card, no cinematic backdrop), so the owner judged the change invisible. Rev 2
completes the transformation: full-bleed hero with a REAL backdrop of the
owner's own Argus Studio session (the ownable visual), floating proof stats,
the decorative panel removed, and the portrait moved to the About section.

Observable outcomes (each CHECKABLE in the rendered page):

1. Full-bleed backdrop layer: `public/hero-backdrop.jpg` (real Argus Studio
   run-session capture) with a left-to-right dark scrim keeping copy legible;
   decorative (empty alt + aria-hidden) (FR-06).
2. Three-line display lockup with the cyan accent on the last line only
   (FR-01, unchanged).
3. Kicker micro-line with glowing dot (FR-02, unchanged).
4. Positioning sub-paragraph (FR-03, unchanged).
5. Dual CTA row (FR-04, unchanged).
6. Proof-stats row now floats bottom-right of the hero on desktop and stacks
   under the CTAs on mobile (FR-05).
7. The profile photo + "Available for Work" badge move to the About section
   as a two-column layout; the hero no longer shows a portrait card (FR-07).

## In scope and out of scope

- In scope: the hero section, its backdrop asset (public/), the About section
  photo slot, hero/about styles, index font link (kept from rev 1), and the
  component tests.
- Out of scope: every other section, routing, theme system, resume.json/CV
  pipelines, the MHL scrollytelling "Dissected" pattern (deferred, RSK-03).

## User journeys and behavior

- Visitor lands: backdrop reads as a real live session behind the copy; the
  eye path is kicker -> lockup -> sub -> CTAs -> floating stats.
- Same two actions: explore (route) and CV (local PDF asset).
- <=900px: the backdrop stays but the scrim strengthens for legibility; stats
  stack; no horizontal overflow.

## Constraints and quality attributes

- **NFR-01**: responsive from 320px; no overflow; stack at <=900px.
- **NFR-02**: zero new dependencies; Space Grotesk stays the only external
  stylesheet (from rev 1).
- **NFR-03**: reduced-motion respected; backdrop is static (no animation).
- **NFR-04**: all existing gates stay green (prettier/eslint/tsc/vitest/
  build/knip/jscpd/CI).
- **SEC-01**: no secrets/tokens/external endpoints; the backdrop contains only
  simulated lab output already public on the Argus showcase.
- **SEC-02**: CV download path local and existing.

## Approved decisions

- **DEC-01**: Space Grotesk display + Inter body (from rev 1).
- **DEC-02**: single cyan accent; owner palette preserved (from rev 1).
- **DEC-03 (rev 2)**: the ownable visual is a REAL screenshot of the owner's
  Argus Studio session (captured from the live showcase), used as a dimmed
  full-bleed backdrop - replacing rev 1's CSS-only panel and MHL's stock room.
- **DEC-04**: static lockup replaces the Typewriter block (from rev 1).
- **DEC-05**: the portrait photo moves to the About section (two-column),
  preserving the personal brand after the hero card is removed.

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

- **RSK-01**: New display font changes vertical rhythm - accepted, owner Philopater, gate = two screenshot widths (1440/390), until the redesign merges.
- **RSK-02**: Muted subtext contrast - accepted, owner Philopater, gate = #b6c2d4 encoded in the style (AA large text), until visual verification passes.
- **RSK-03**: The MHL "Dissected" scrollytelling sections (30k px tall) - deferred, owner Philopater, gate = a future separate spec, until requested.
- **RSK-04**: Stats numbers must stay honest - accepted, owner Philopater, gate = provenance comments in Hero.tsx, until numbers change.
- **RSK-05**: Backdrop weight - accepted, owner Philopater, gate = 106KB JPEG with a dark scrim (no layout shift; explicit dimensions), until a lighter capture replaces it.

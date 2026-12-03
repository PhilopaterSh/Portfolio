# Design: Portfolio Hero Redesign (MobileHackingLab-inspired anatomy)

> Status: **APPROVED** - revision 1 - approver: **Philopater Shenouda (owner)** -
> directive: chat 2026-12-03 "extract these features in detail... use them in
> designing my Portfolio page" + mock review. Gate may proceed.

## Problem and intended outcomes

The current hero (Inter-only title, description, social pills) reads like a
generic developer page. The redesign ports the anatomical patterns extracted
from mobilehackinglab.com (computed-style extraction, 2026-12-03) onto the
existing PhilopaterSh design system, without copying its palette.

Observable outcomes (each CHECKABLE in the rendered page):

1. A three-line display lockup ("Assess. / Exploit. / Report.") set in Space
   Grotesk 700 with tight negative tracking; ONLY the third line uses the cyan
   accent (FR-01).
2. A kicker micro-line with a glowing dot introducing the owner's name and role
   (FR-02).
3. A real positioning sub-paragraph sourced from the portfolio SSOT copy
   (FR-03).
4. A dual-CTA row: filled cyan primary + ghost secondary (FR-04).
5. A proof-stats row with three sourced numbers (FR-05).
6. A CSS-only "live session" studio panel echoing the real Argus Studio UI -
   the ownable visual instead of stock imagery (FR-06).

## In scope and out of scope

- In scope: the hero section of the home page (Hero.tsx), its styles
  (base.css/hero.css), the font-loading link (index.html), and one component
  test file proving the markers.
- Out of scope: every other section, the theme system, routing, the
  resume.json/CV pipelines, any scrollytelling "Dissected" sections (explicitly
  deferred - see RSK-03), mobile nav changes.

## User journeys and behavior

- A visitor lands: kicker -> lockup -> sub -> CTAs -> stats read top-to-bottom
  in under 5 seconds; the panel sits right of the lockup on desktop.
- Primary action: "Explore my work" scrolls to the about/experience content.
- Secondary action: "Download CV" opens the existing generated PDF
  (`CV_Philopater.pdf` served from public/).
- Narrow screens (<=900px): panel hides, columns stack, lockup type scales
  down without clipping; stats wrap.

## Constraints and quality attributes

- **NFR-01**: responsive from 320px; no horizontal overflow; stack at <=900px.
- **NFR-02**: no new runtime dependencies; Space Grotesk loads via a Google Fonts
  stylesheet link added to index.html (fonts only, no scripts); Inter stays the body font.
- **NFR-03**: existing `prefers-reduced-motion` handling remains; the new panel
  is static CSS (no animation).
- **NFR-04**: build/test gates unchanged (prettier, eslint, tsc, vitest, vite
  build, knip, jscpd, both CI gates green).
- **SEC-01**: no secrets, tokens, or external endpoints in code; no new
  third-party scripts.
- **SEC-02**: the CV download link must resolve to the existing local asset
  path (no dead link, no external host).

## Approved decisions

- **DEC-01**: Add Space Grotesk as the display face; keep Inter for body copy.
  Justification: the extracted MHL identity comes from the 122px/-5.5px
  Space Grotesk lockup; Inter alone cannot reproduce it.
- **DEC-02**: Keep the owner's cyan `#00F2FF` single-accent system; do NOT copy
  MHL's mint. The accent is used once (the third lockup line + primary CTA).
- **DEC-03**: Replace the stock-photo idea with a CSS-only "live session"
  panel echoing the real Argus Studio UI (the ownable visual; zero asset
  dependency).
- **DEC-04**: The existing Typewriter title block is replaced by the static
  lockup (typing harms the 5-second read; the animation budget moves to the
  rest of the page).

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

- **RSK-01**: New display font changes vertical rhythm near the hero fold - accepted, owner Philopater, gate = two screenshot widths (1440/390), until the redesign merges.
- **RSK-02**: Muted subtext contrast - accepted, owner Philopater, gate = #b6c2d4 encoded in the style (AA large text), until visual verification passes.
- **RSK-03**: The MHL "Dissected" scrollytelling sections (30k px tall) - deferred, owner Philopater, gate = a future separate spec, until requested.
- **RSK-04**: Stats numbers must stay honest - accepted, owner Philopater, gate = provenance comments in Hero.tsx (1,330h Digilians; 21 Argus tools; 4+ certs), until numbers change.

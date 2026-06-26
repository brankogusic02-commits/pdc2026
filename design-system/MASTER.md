# PDC — Design System (MASTER)

**Project:** PDC — Professional Diamond Cutting (Rijeka / Kvarner, HR)
**Direction:** Industrial Precision — warm concrete light base + bold graphite "blueprint" dark sections, refined hi-vis **safety amber** accent ("the cut").
**Generated with:** `ui-ux-pro-max` (Construction/Architecture palette) + `frontend-design` principles.

---

## Signature

- **The kerf** — a precise diamond-cut hairline (3px amber bar) used as the heading underline (`.heading-kerf`), eyebrow tick (`.kerf-bar`), and a line scoring across hero/service images. It is literally what PDC does to concrete.
- **Datasheet spec tags** (`.spec-tag`) — monospace chips showing *real* capabilities: `Ø 32–202 mm`, `700 mm`, `67 dB`, `40 kVA`. Structure encodes truth, not decoration.

## Color tokens (Tailwind)

| Token | Hex | Use |
|------|-----|-----|
| `amber.500` (DEFAULT) | `#F5B301` | Accent / primary CTA / the cut |
| `amber.400` | `#FCC419` | Hover, accents on dark |
| `amber.700` | `#A86F00` | Amber text on light (AA) |
| `concrete.50` | `#FAF9F7` | Alt light surface |
| `concrete.100` | `#F4F3F0` | Page background |
| `graphite.950` | `#0C0D10` | Headings, footer, dark cards |
| `graphite.900` | `#141619` | `bg-blueprint` dark sections |
| `graphite.600` | `#434A54` | Body text on light |
| `graphite.200` | `#CFD3D8` | Borders / dividers |

`bg-blueprint` = graphite-900 + faint 28px grid (concrete formwork feel).

## Typography

- **Display:** `Space Grotesk` (technical, precise) — headings, numbers, logo wordmark.
- **Body:** `Inter` — full Croatian/German diacritic support, high readability.
- **Mono:** `IBM Plex Mono` — eyebrows, nav labels, spec tags, stat labels (datasheet voice).
- Headings use `tracking-tightest` (-0.04em) + `text-wrap: balance`.

## Components / utilities

- Buttons: `.btn-amber` (primary), `.btn-dark`, `.btn-ghost`.
- `.eyebrow` / `.eyebrow-amber` — mono uppercase kicker with a kerf tick.
- `.spec-tag` / `.spec-tag-dark` — technical chips.
- `.container-pdc` — `max-w-7xl` + responsive gutters.
- Cards: hairline `border-graphite-200`, `shadow-card` → `shadow-card-hover`; grids use `gap-px` on a graphite background for crisp 1px dividers.

## Section rhythm (homepage order)

Hero (dark) → TrustStrip → Services → Partners → AboutUs → ContractorsCTA (dark) → FAQ → Contact (dark) → Footer (graphite-950).

Vertical rhythm: sections `py-20 md:py-28`; section headers use eyebrow + `.heading-kerf` H2 + lead paragraph.

## Quality floor

- Visible keyboard focus (`ring-amber-500`), `prefers-reduced-motion` respected, responsive 375 → 1440, AA text contrast, lazy-loaded images/map, accordions use `grid-rows-[0fr→1fr]` (no layout jank).
- SEO preserved: keyword-rich `<title>`/meta + JSON-LD untouched; visible H1 cleaned of `PDC.hr |` filler.

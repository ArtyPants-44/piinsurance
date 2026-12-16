# PI Insurance — rebuild

Professional indemnity insurance, a sub-brand of Simple Insurance.
Live site: https://piinsurance.com.au

Astro static site. Same stack, same component architecture and the same
motion layer as the Simple Insurance build — PI tokens and new section
compositions on top.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

## What's shared with Simple Insurance

Carried over unchanged, so the two sites stay a family and fixes land in
both:

- `src/scripts/motion.js` — reveal, scroll + cursor parallax, stepper,
  counters, nav, plus two new modules (finder, accordion)
- `src/components/Cta.astro` — the dual-label coral button
- `src/components/Icon.astro` + `src/data/supplied-icons.js`
- The nav shell and its burger→close morph
- Manrope ExtraBold headings with the specced negative tracking

## What's PI

- **Palette** — the full 25-stop Primary PI scale off `#7287F5`, from
  `tokens.css`. Nothing else in the project hardcodes a colour.
- **Surface classes** — `.surface-white`, `.surface-tint`,
  `.surface-tint-deep`, `.surface-deep`, `.surface-deepest`,
  `.surface-ink`. Each sets `--on-surface-heading`, `--on-surface-accent`,
  `--on-surface-body`, `--on-surface-muted` and `--on-surface-card` to the
  approved pairing for that background, so a section can't accidentally
  use a failing combination. Put one on a `<section>` and the children
  follow.
- **Two-tone headings** — `.h-two-tone` with `<em>` on the accent line.
  Colours come from the surface class, per the documented pattern.
- **Brand lockup** — Simple symbol, hairline divider, PI wordmark. The
  parent/sub relationship made structural.

## Sections

| Section | Surface | Notes |
|---|---|---|
| Hero | ink (1000) | Occupation finder, aurora glow, pattern shapes |
| Popular occupations | tint-deep (75) | 9 tiles, hover wash + travelling arrow |
| How PI works | deep (800) | 6 concepts; claims-made is a drawn timeline |
| How it works | tint (30) | 3-step stepper with image crossfade |
| Real examples | white | 3 case-study cards |
| Talk to a broker | deepest (900) | Image + scrim, broker credentials card |
| Common questions | tint (30) | Accordion |
| Footer | ink (1000) | Pattern field, regulatory block |

## Interaction

| Attribute | Effect |
|---|---|
| `data-reveal` | Fade + rise on entering viewport. Variants: `scale`, `left`, `right` |
| `style="--i:2"` | Stagger index — 85 ms per step |
| `data-parallax="0.1"` | Vertical drift on scroll |
| `data-cursor-parallax="30"` | Drifts toward the cursor |
| `data-finder` | Occupation search — live filter, keyboard nav |
| `data-accordion-item` | FAQ, animated from measured height |
| `data-stepper` | 3-step walkthrough |

Everything collapses to static under `prefers-reduced-motion`. Cursor
parallax is skipped on coarse pointers.

### The occupation finder

The hero search is the one interaction this site needs to do well. It
filters on the occupation label *and* a `terms` list in
`src/data/content.js`, so "dev" finds IT consultants and "payroll" finds
bookkeepers. Arrow keys move, Enter follows, Escape closes. Add synonyms
by editing `terms` — no code change needed.

## Open items

1. **PI logo export** — the lockup is built from the real Simple symbol
   paths plus a Manrope wordmark. The official PI lockup
   (`PI-logo-white` / `PI-logo-reserve-01` / `-02` in Figma) could not be
   exported from this environment. Swap before launch.
2. **Photography** — everything in `public/images/` is a placeholder.
   See `ASSETS.md`.
3. **Pages** — this is the homepage only. Every nav item, occupation,
   guide and case study links to a path that doesn't exist yet.
4. **Enquiry form** — `/enquiry/` is linked but not built. The live site
   has it as a separate page, so there's no inline form here.

## Compliance

The regulatory block in `Footer.astro` — general advice warning, policy
limits note, and the Simple Insurance / Metrix Connect ABN, CAR and AFSL
numbers — is carried over verbatim from the live site. **Don't edit it
without sign-off.**

All body copy is the client's, word for word. Only the design and
interaction changed.

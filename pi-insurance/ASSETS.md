# Assets needed

Everything in `public/images/` is a PI-blue placeholder. Drop real files
in at these exact names and nothing else needs changing.

| File | Used in | Size | Notes |
|---|---|---|---|
| `hero-pi.mp4` | Video header | 1280×720 | **supplied** — 2.3 MB source encoded to 520 KB |
| `hero-pi.jpg` | Video header poster | 1280×720 | frame one of the video, so playback starts with no jump |
| `hero-engineer.jpg` | *not on the page* | 1456×816 | supplied; retired from the hero when the video arrived, kept for reuse |
| `step-occupation.jpg` | How it works — step 01 | 900×1000 | Portrait |
| `step-enquiry.jpg` | How it works — step 02 | 900×1000 | Portrait |
| `step-call.jpg` | How it works — step 03 | 900×1000 | Portrait |
| `broker-alex.jpg` | Talk to a broker | 1920×1080 | Sits under a heavy scrim; a darker frame suits it |
| `og-card.jpg` | Social share | 1200×630 | |
| `favicon.svg` | Browser tab | — | Currently a typeset "PI" on brand blue |

## Hero video

The header is the video, under a flat black scrim. Encode used: H.264,
`-crf 27 -preset slow`, `yuv420p`, no audio track (autoplay needs it),
`-movflags +faststart` so it starts before it finishes downloading.
2.3 MB in, 520 KB out at the same 1280×720.

The scrim is 0.66 rather than the frame's 0.63. Measured over every third
frame, PI/500 "for your work" bottoms out at 2.91:1 at 0.63, where the
man's head and the window sit behind it; 0.66 holds 3.19:1 or better (AA
for large text). Every other piece of text on the video clears its AA bar
with room to spare. If a replacement video is brighter behind the
headline, re-run that check: `--hero-scrim` in `tokens.css` is the dial.

Under `prefers-reduced-motion`, `motion.js` holds the poster frame.

## Logo

Done — both supplied exports are in, as real outlined paths in
`src/data/logo.js` and rendered through `Brand.astro`.

The two variants are **not** an inversion of each other, so `tone` picks a
fill set rather than flipping colours:

| | Tile | S | Dot | Wordmark |
|---|---|---|---|---|
| `tone="dark"` — light surfaces (`PI-logo-white`) | ink | PI blue | white | ink |
| `tone="light"` — PI/700+ surfaces (`PI-logo-reserve-02`) | PI blue | near-black | white | white |

"PI" stays `#7287F5` in both. Variants: `lockup`, `stacked` (symbol over
"simpleinsurance", for the mobile nav), `symbol`. `favicon.svg` is
generated from the reverse symbol — the blue tile reads far better at
16px than an ink one.

**One thing to check:** both exports ship the divider as
`stroke="black"`, which on `PI-logo-reserve-02` would be invisible against
a dark surface. I treated that as an export slip and set it to match the
wordmark (45% white) on the dark variant. If the divider is meant to be
absent on the reverse, say so and I'll drop it.

Still outstanding: `PI-logo-reserve-01`. I don't know how it differs from
`-02`, so nothing uses it.

### The parent brand

`SimpleBrand.astro` carries the **Simple Insurance** lockup, used in the
two places the page names who the broker actually is — the hero "Your
insurance broker" card and the "Arranged by" panel. PI Insurance is the
brand; Simple Insurance is the broker arranging the cover, so those two
moments must show the Simple mark. Kept as a separate component on
purpose: they're different marks with different meanings, not two skins of
one thing.


## Pattern shapes

The hero and stepper use the quarter-disc + circle geometry from
`shape-horizontal`, redrawn inline with PI tokens. If the PI variants
differ (the Figma inventory lists 3 variants each of `shape-horizontal`
and `shapes-vert` — light, medium, dark+circle), send them and I'll
replace the inline paths.

`background-01`, the tiled logo pattern, is approximated in the footer as
a CSS quarter-disc field. The real tile would be better.

## Icons

All 20 supplied filled icons live in `src/data/supplied-icons.js` (32px
box, colour stripped, `fill="currentColor"`). The eleven from the Figma
industry set landed here: marketing, business-report, manager, calculator,
business-network, design, engineer, tools, general-ledger, it,
programming. With `charity` and `house` already in, that is 13 of the 15
industry icons; `professional` and `nailer` weren't needed.

Every one of the 42 occupations and all six categories now use a supplied
icon. No drawn stand-ins remain; the old stroked `briefcase` is deleted.

Not exported yet, and not needed by this page: the feature icons (policy,
legal-compliance, agent, faqs-support, brief, document-edit,
medical-care, medical-centre, clinic, documents, test-passed, profile)
and the `arrows-default` set. The hero arrow is drawn from the
`arrows-default` diag-right-up render — 19px round stroke in a 180px
frame, arms the full width of the glyph. Send the SVG if you'd rather it
be the export.

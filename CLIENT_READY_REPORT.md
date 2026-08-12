# ALADIN’S Client-Ready Report

## Product image processing

- Products processed: 11
- Transparent derivatives created: 11
- Products retaining original backgrounds in the rendered website: 0
- Failed cutouts: 0
- Originals preserved unchanged: 11 JPEG files in `public/assets/aladin-foods/products/`
- Display assets: 11 transparent WebP files in `public/assets/aladin-foods/products/derived/`
- Original total weight: 2,142,843 bytes
- Derived total weight: 1,690,654 bytes
- Display-asset reduction: 21.1%

The deterministic processor removes only neutral-white pixels connected to the outer image edges. Enclosed white label areas remain opaque. Every derivative passed checks for a complete alpha-bound can, 32px safe margins, unchanged geometry, minimum resolution, unique file identity and no blue Photoshop-badge candidate.

| Product | Original | Derived | Status | Derived dimensions |
|---|---|---|---|---|
| Chicken Haleem | `chicken-haleem.jpg` | `derived/chicken-haleem.webp` | Transparent WebP | 608×939 |
| Chicken Karahi | `chicken-karahi.jpg` | `derived/chicken-karahi.webp` | Transparent WebP | 614×951 |
| Karachi Chicken Nihari | `karachi-chicken-nihari.jpg` | `derived/karachi-chicken-nihari.webp` | Transparent WebP | 587×908 |
| Karachi Mutton Nihari | `karachi-mutton-nihari.jpg` | `derived/karachi-mutton-nihari.webp` | Transparent WebP | 614×950 |
| Mutton Haleem | `mutton-haleem.jpg` | `derived/mutton-haleem.webp` | Transparent WebP | 608×939 |
| Aalu Baingan | `aalu-baingan.jpg` | `derived/aalu-baingan.webp` | Transparent WebP | 623×965 |
| Aalu Palak | `aalu-palak.jpg` | `derived/aalu-palak.webp` | Transparent WebP | 627×972 |
| Desi Choley | `desi-choley.jpg` | `derived/desi-choley.webp` | Transparent WebP | 636×988 |
| Sarsoon Ka Saag | `sarsoon-ka-saag.jpg` | `derived/sarsoon-ka-saag.webp` | Transparent WebP | 622×963 |
| Tarka Daal | `tarka-daal.jpg` | `derived/tarka-daal.webp` | Transparent WebP | 621×963 |
| Lahori Chana Masala | `lahori-chana-masala.jpg` | `derived/lahori-chana-masala.webp` | Transparent WebP | 619×959 |

## Presentation changes

- Aladin Foods hero: Karachi Chicken Nihari is the lead can, supported by Chicken Haleem, Tarka Daal and Lahori Chana Masala on a warm grounded stage.
- Homepage: central Karachi Chicken Nihari with Chicken Haleem and Tarka Daal supports; no rectangular image backgrounds.
- Product grid: warm-neutral 4:5 stages, larger optical can scale, grounded shadows, equal card structure and restrained hover feedback.
- Range copy: consumer-facing Meat and Vegetarian introduction plus official-shop pricing and availability guidance.
- Homepage Our Story: existing heritage image now anchors left with a shorter crop; projected solid-black panel exposure remains below 20% at tested widths.

## Ps badge investigation

No Photoshop/Ps badge element exists in source or in a clean browser DOM. Pixel analysis found no blue badge candidate in any of the eleven originals. The recorded badge is therefore consistent with an external browser-extension overlay; no CSS workaround was added.

## Verification

- Lint: PASS
- Type-check: PASS
- Production build: PASS
- Responsive browser tests: PASS at 390px, 768px, 1024px and 1440px
- All 11 cards use local transparent derivatives and contain complete images
- Hero occupancy, stage containment, filters, focus, external links, console, one-H1 and overflow checks: PASS
- Reduced motion: four static hero products, no tilt or light sweep
- `/canteen`: HTTP 404
- `/products`: HTTP 308 to `/aladin-foods`
- Franchise SHA-256 before/after: `BBA4C52E84BCF8E2A7C145B0D4C132DEA5F387A565DF61494A9893D251666699`
- Homepage hero-motion and signature-grid hashes: unchanged
- Menu Signature Dish Theatre component and CSS hashes: unchanged
- Screenshots generated or inspected: none

## Media & Moments visibility

- Initial collection: nine rights-confirmed official items — five client-hosted videos and four YouTube videos embedded by the client's official gallery.
- Poster assets: nine sharp 720×1280 local WebP posters. Three portrait client videos use selected clean source frames; two landscape client videos and four highest-available official YouTube thumbnails use the complete image in an approved-logo warm-dark stage. No blurred duplicate backgrounds or hotlinked posters remain.
- Focal mapping: Younus `50% 42%`, Naya Dastarkhwan two `50% 38%`, Naya Dastarkhwan one `50% 44%`; six designed-frame posters use `50% 50%`. Full mapping is recorded in `MEDIA_CONTENT_MAPPING.md`.
- Featured item: `Younus Khan visits ALADIN’S`, labelled as a special-guest visit rather than an endorsement. Its Homepage card can run one muted 2–8 second preview only while at least 55% visible; reduced-motion and data-saving modes keep the poster static.
- Homepage: `ALADIN’S LIVE` keeps its approved heading and placement. Standard/featured widths are 312/343px at 1440px, 350/385px at 1024px, approximately 369/406px at 768px and approximately 320px at 390px. The seamless duplicate belt completes one sequence in 42 seconds and pauses for hover, focus, pointer interaction, playback, off-viewport and hidden-tab states.
- Homepage information: cards show category, title, actual platform, verified location/date and Watch control only; detailed captions remain on archive/detail pages.
- Featured archive section: 40% editorial introduction and 60% substantially larger 9:16 featured stage on desktop, stacked full-width on mobile.
- Filters: only non-zero public categories render — Celebrity Visits (2), Events & Launches (3), Latest Social Updates (3). Location and year filters remain; Clear Filters appears for active selections.
- Zero-result copy: `No moments match these filters.` with a visible `Clear Filters` action. The former approval-workflow copy has zero public matches.
- Playback: source-aware click-to-load modal, correct aspect-ratio stage, context, Escape close, trapped/restored focus, body-scroll lock, one active player and full player cleanup. YouTube uses `youtube-nocookie.com`.
- Archive: `/media` remains active with editorial three/two/one-column grid behavior, filters, load more and nine static detail routes. Unapproved detail IDs return the custom 404.
- Content mapping: titles, categories, media URLs, public-figure naming basis, dates and location display were checked across all nine records in `MEDIA_CONTENT_MAPPING.md`.
- Navigation: Media & Moments is active in desktop navigation, mobile navigation and footer.
- Safety: drafts, rejected imports, rights-unconfirmed records and incomplete records remain excluded. Visits and guest feedback are not rewritten as endorsements.
- Future sync: source-neutral `MANUAL_APPROVED` and `API_SYNC` adapter modes plus server-only Instagram, YouTube and TikTok environment-variable documentation are present. No credentials are committed.
- QA: lint, type-check, production build and responsive DOM/browser tests pass at 390px, 768px, 1024px and 1440px without browser screenshots. Tests cover carousel geometry/motion/pause, featured preview policy, filters/counts/clear state, editorial grid columns, modal focus/cleanup, all nine detail routes, reduced motion, data saving, console and overflow.
- Locked hashes: every before/after value is identical — Franchise `BBA4C52E…66699`; Homepage page `F7587ACA…E738`, motion/media `41684217…E32C`, `AEF38FF6…E891`, `65F04D9C…F018`, signature grid `4D1795FF…3DAC`; Menu Theatre `0C45D7AA…16C0`, `2076A9BA…17D1`; Aladin Foods core `057C9182…6F18`, `CD820EAF…EE3C`, `CFE464D1…7F93`, `FA57653F…245`, `705444FB…7CC4`.
- Screenshots generated or inspected: none.

## Remaining client verification

Official Instagram Reel, YouTube Shorts and TikTok item URLs plus their future API account identifiers/credentials remain client inputs. The manually curated official-site collection does not depend on them for launch. Prices, availability, ingredients, allergens, nutrition and product claims remain governed by the official Aladin Foods shop and are intentionally not duplicated in this preview.

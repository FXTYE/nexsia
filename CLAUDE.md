# Nexsia — Project Brief

Static affiliate comparison site (no framework, no build step) deployed to Cloudflare
Pages at `nexsia.pages.dev`. Currently ~130 HTML pages (the counts under "Content structure"
below are from August 2026 and are out of date). Read this before making changes —
several conventions below aren't obvious from the file structure alone.

## How the site is built

- **Pure HTML/CSS/JS.** No React, no bundler, no npm build. Every page is a
  self-contained `.html` file with its own `<style>` block for page-specific CSS.
- **Shared chrome via runtime injection.** `header.html` and `footer.html` contain
  the nav and footer markup. Every page has `<div id="site-header"></div>` and
  `<div id="site-footer"></div>` placeholders. `nexsia.js` fetches both files and
  injects them on load, then dispatches a `nexsia:chrome-ready` event once done.
  **Editing `header.html` or `footer.html` changes every page at once** — this is
  the main lever for site-wide nav/footer changes.
- **Shared CSS.** All header/footer/mega-menu/mobile-nav CSS lives in `shared.css`,
  linked via `<link rel="stylesheet" href="shared.css">` on every page. Page-specific
  CSS (hero sections, comparison tables, pricing cards, etc.) stays inline in each
  page's own `<style>` block. If something looks like site chrome, it belongs in
  `shared.css`, not inline.
- **Deploy = push to the main line.** `.github/workflows/deploy.yml` publishes the site to the
  `nexsia` Cloudflare Pages project every time `claude/new-session-s7e7et` is updated (set up
  31 Dec 2026; it replaced the old zip-and-upload routine). Work on another branch is not
  live until it is merged into that branch. `CLAUDE.md` and `.github/` are left out of the
  published site. If the live site looks stale, check the workflow run before the code.

## Content structure

- **22 review pages** (`<tool>-review.html`) — one per tool.
- **22 comparison pages** (`<tool>-vs-<tool>.html`) — every possible pair within
  each category has a dedicated page (e.g. all 6 pairs across the 4 Email Marketing
  tools, all 6 pairs across the 4 Web Hosting tools).
- **5 pillar/category pages** (`best-<category>.html`) — "Best X" roundup pages
  that link out to the reviews and comparisons in that category.
- **3 free tools** (`jpg-to-pdf.html`, `pdf-to-jpg.html`, `merge-pdf.html`).
- **6 utility/legal pages** — `about.html`, `contact.html`, `privacy.html`,
  `terms.html`, `review-methodology.html`, `affiliate-disclosure.html`.
- **Categories covered so far:** Creator Tools, Sales Funnels, Course Platforms,
  Copywriting Tools, Email Marketing, Web Hosting.

## Conventions that aren't obvious

### `--maxw` (content width)
Each page sets a `--maxw` CSS custom property controlling its content column width:
- `1000px` — homepage, pillar/category pages (`best-*.html`), free tools
- `960px` — the site-wide standard (reviews, comparisons — the majority of pages)
- `760px` — the 6 simple text pages (about/privacy/terms/contact/etc.) — narrower
  for reading comfort

**Important:** the header and footer should always render at the `960px` standard
regardless of the page's own `--maxw`, since `.topbar` and `footer` reuse the page's
`.wrap` class for their inner content. The 6 narrow pages need this explicit override
to stay full standard width:
```css
.topbar .wrap,footer .wrap{max-width:960px}
```
This was a real bug (header/footer visibly narrower than the rest of the site) —
already fixed on the 6 affected pages, but worth knowing if a new simple page gets
added with a non-standard `--maxw`.

### Comparison page anatomy
Every `<tool>-vs-<tool>.html` page follows the same section order and ID scheme —
useful for scripting bulk edits:
`hero` → `quickpick` → VS image-slider (drag-to-compare) → `#compare` (table) →
`#categories` (round-by-round) → `#pros-cons` → `#features` → `#pricing` →
`#fit` (decision graphic) → `#verdict` → `#faq` → related-comparisons footer.

Each comparison page defines two CSS custom properties for its brand colors:
```css
--a:#763add;   /* left-side tool's brand color */
--b:#ff5c28;   /* right-side tool's brand color */
```
`.vs-mark.a` / `.vs-mark.b`, winner-pill badges, chart bars, and the pricing card
badges all key off these — so a comparison page's colors should always derive from
`var(--a)` / `var(--b)`, not be hardcoded per-element.

### Affiliate links
Centralized in `nexsia.js` in the `AFFILIATE_LINKS` object (~30 keys). **Every
value is currently the placeholder `"#"`** — none of the real affiliate program
URLs have been filled in yet. Each `<a data-aff="toolname">` button on every page
resolves its `href` from this object at runtime. To activate a real affiliate link,
update the value in `nexsia.js` — no per-page changes needed.

### Figures with desktop/mobile variants
Custom SVG charts and decision graphics use a `.fig-desktop` / `.fig-mobile` pair
(two separate `<svg>` blocks, same content, different aspect ratios/sizing). The
responsive show/hide rule lives in `shared.css`:
```css
@media(max-width:680px){.fig-desktop{display:none}.fig-mobile{display:block;width:100%;height:auto}}
@media(min-width:681px){.fig-mobile{display:none}.fig-desktop{display:block;width:100%;height:auto}}
```
This was missing for a long stretch (43 pages affected) — both SVGs rendered
stacked on every screen size until it was added. If a new page uses this pattern
and both variants show at once, this is the first thing to check.

### Favicon
`favicon.svg` is the source of truth (navy square, white "N", orange corner flag —
matches the wordmark's orange accent on "ia"). PNG/ICO variants
(`favicon-16x16.png`, `favicon-32x32.png`, `favicon-48x48.png`,
`apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`,
`favicon.ico`) are generated from it — if the source SVG ever changes, regenerate
all of these rather than hand-editing the PNGs.

## Known recurring bug pattern — check for this first

Across this project, the single most common bug has been **markup and content
built correctly, but the CSS to render it never written** — not a logic error, a
missing rule. This has hit:
- The `.fig-desktop`/`.fig-mobile` responsive switch (above)
- `.pc-cols`/`.pc-item`/`.tag`/`.quote` (pros & cons cards) — existed on review
  pages, was completely absent on 22 comparison pages
- `.price-cols`/`.price-card`/`.ptier` (pricing cards) and `.feat-grid`/`.feat`
  (feature grids) — same story, comparison pages only
- `.vs-mark` badge colors — a hardcoded `background:#fff` on the *base* `.vs-mark`
  rule (added to support one page's logo-image hero badge) silently broke every
  other badge reusing that class on the same page, on 4 pages

**When auditing a page or building something new, don't just check the markup is
right — actually render it and look, or grep for every class used in the markup
and confirm each one has a matching CSS rule (check both the page's own `<style>`
block and `shared.css`).** A class existing in markup with zero matching selector
is the recurring failure mode here, and it's easy to miss by only skimming code.

## Verification checklist (what a full pass should include)

For any change touching multiple pages or shared files:
1. CSS brace balance per page (`{` count == `}` count inside `<style>`)
2. `<div>` / `</div>` balance
3. `<section>` / `</section>` balance
4. Zero broken internal links (`href="*.html"` targets all exist)
5. All inline `<script>` blocks pass `node --check`
6. `nexsia.js` passes `node --check`
7. `sitemap.xml` is valid XML
8. Actually render at least one changed page in a headless browser and look at it —
   don't rely on code review alone, given the pattern above

## Sitemap

`sitemap.xml` should be kept in sync with the page list — it has gone missing
entirely from a deploy at least once before. Homepage priority `1.0`, pillar pages
`0.9`, standard content `0.8`, utility/legal pages `0.4`.

## Review scorecard and framed screenshots (added 31 Dec 2026)

- Every `<tool>-review.html` hero has a `.scorecard` (styles in `shared.css`): the overall
  score, four sub-scores, the key facts and the main affiliate button. It replaced the old
  `.rating-row`, `.cta-wrap` and `.facts` blocks.
- Sub-score criteria are per category (VPNs: Speed, Privacy, Ease of use, Value; hosting:
  Performance, Support, Ease of use, Value; and so on). The four sub-scores were drafted from
  each review's own pros, cons and cited ratings, and average to the overall score within
  0.05. Keep that true when changing any of them.
- Comparison pages show a `.h2h` score strip above the quick-pick cards (53 of 59 pages: both
  tools need a review scorecard with the same four criteria). The strip copies its numbers
  from the two review pages, so after changing a review's sub-scores, rebuild the strips.
  Sub-scores were checked against each comparison page's own category winners; keep them
  consistent (e.g. don't score a tool lower on Speed than a rival the page says it beats).
- Never put `overflow-x:hidden` (or any `overflow` other than `clip`) on `body`: it stops the
  sticky header and the sticky section bar from following the scroll on every page. The
  sideways-scroll safety net in `shared.css` uses `overflow-x:clip` for that reason. After any
  change to `shared.css`, scroll a page and check both bars still stick.
- New class names must not reuse `.win`, `.bar`, `.rev` or `.nm`: pages already style those.
- Homepage screenshots on reviews sit in a `.shot-frame` browser-window frame (`shared.css`).
- The footer promo strip is navy with an orange link (was purple).
- Homepage hero has a "compare A vs B" picker (`#picker` in `index.html`): two buttons open a
  custom app chooser (bottom sheet on phones, dialog on desktop) with logos, category groups
  and search. It replaced native `<select>` menus, which looked cheap on iPhone; don't go back
  to them. Its inline script holds `PAIRS` (comparison pages), `APPS` (name and logo) and
  `GROUPS` (categories): update those when a comparison page or tool is added.
- "Best X" pages show a `.pick-score` strip in each pick, copied from that tool's review
  scorecard (rebuild after changing review scores). Canva has no review, so it keeps stars.
- Phones get a sticky button bar (`initStickyCta` in `nexsia.js`, `.sticky-cta` in
  `shared.css`) built from the review scorecard button or the two quick-pick buttons.
- Site-wide clean-up: `shared.css` (loaded after each page's own styles) overrides the shared
  tokens for every page: white background, no card shadows, 14px radius, larger `h2`, more
  section padding, grey eyebrow labels. Change those there, not per page.

## Launch-readiness state (audited 31 Dec 2026)

- **Site address.** No custom domain yet. Canonical tags, social tags, `sitemap.xml` and
  `robots.txt` all use `https://nexsia.pages.dev` with clean URLs (no `.html`, which is how
  Cloudflare Pages serves them). When a domain is bought, replace that base everywhere.
- **Byline.** Reviews, comparisons and pillar pages carry a `.byline` (styles in `shared.css`):
  Tye's photo (`images/tye-akbulut.jpg`, from his PROP3R admin profile), "Reviewed by Tye Akbulut"
  linking to `about.html`, the last-updated line and a link to `review-methodology.html`.
- **Unfinished screenshots are hidden, not removed.** `shared.css` hides the VS slider figure
  while either image is missing (`.vsslider.vs-noimg`) and the review "screenshot goes here"
  frame (`.shot-ph`). Adding the image files a slider expects brings it back automatically;
  a review frame needs its `.shot-ph` block swapped for an `<img>`.
- **Affiliate disclosure.** `nexsia.js` (`showAffiliateNote`) adds a `.aff-note` strip under
  the header on any page that has `a[data-aff]` buttons. Styles are in `shared.css`.
- **Unsourced quotes.** 79 quoted user reviews carry `<!-- TODO: link source -->` inside the
  `<cite>`. Each still needs a real source link, or the quote removed.
- **Homepage screenshots.** Sliders and review frames use `images/<tool>-homepage.jpg`
  (1600x900 captures of each tool's public homepage, Dec 2026). Six sites refused the capture
  with a bot check (Bluehost, Cloudways, Kit, ManyChat, Sora, GoHighLevel), so their sliders
  and review frames are still hidden; add a file with that name to bring them back. Vidyo.ai
  now redirects to quso.ai, so its page needs a content decision.
- **Still open:** real affiliate URLs (all `"#"`), official logo files for the 7 customer-support
  tools (currently stand-in SVGs), the six missing homepage screenshots, a Google Analytics ID plus cookie
  notice, and a price/date refresh (pages say Aug/Sept 2026).

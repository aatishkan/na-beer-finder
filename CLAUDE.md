# NA Beer Finder — Project Documentation

A quiz-based web app that recommends non-alcoholic beers based on the user's taste in alcoholic beers. No build tools, no server, no npm. Everything runs by opening `index.html` in a browser.

**Domain:** nabfinder.com — deploying to Netlify.

---

## File Structure

```
na-beer-finder/
├── beers.js                    ✅ complete — beer database (100 alcoholic + 100 NA beers)
├── algorithm.js                ✅ complete — quiz engine + recommendation algorithm
├── test.html                   ✅ complete — browser console test harness
├── index.html                  ✅ complete — the full web app UI (3 screens)
├── blog.html                   ✅ complete — blog index (featured hero card + 5-card grid)
├── about.html                  ✅ complete — about page with flow diagram + rating scale + NAB section
├── blog-beginners-guide.html   ✅ complete — featured article (first-person, 9 numbered sections, no beer names)
├── blog-three-tips.html        ✅ complete — Three Tips To Try One (Getting Started, no beer names)
├── blog-craft-na-brewing.html  ✅ complete — The Rise of Craft NA Brewing
├── blog-na-vs-regular.html     ✅ complete — NA Beer vs. Regular Beer (comparison table)
├── blog-lager-lovers.html      ✅ complete — Best NA Beers for Lager Lovers (placeholder buy links)
├── blog-dry-january.html       ✅ complete — Dry January and Beyond (mindful drinking)
├── favicon.svg                 ✅ complete — SVG favicon ("0%" amber mark on charcoal tile)
├── robots.txt                  ✅ complete — crawl rules + sitemap reference
├── sitemap.xml                 ✅ complete — lists all 9 indexable pages
├── CLAUDE.md                   this file
└── tests/
    ├── e2e.spec.js             ✅ complete — Playwright end-to-end test suite (7 flows)
    ├── playwright.config.js    ✅ complete — Playwright config (serves project root on :3000)
    ├── package.json            ✅ complete — test dependencies (@playwright/test, serve)
    └── persona-report.js       ✅ complete — persona-based recommendation report generator
                                              (outputs tests/persona-report.html)
```

**Do not touch `beers.js` or `algorithm.js`.**

**Load order matters.** `beers.js` must be loaded before `algorithm.js`.

```html
<script src="beers.js"></script>
<script src="algorithm.js"></script>
```

---

## Visual Design (shared across all pages)

- **Dark craft bar aesthetic**
- Background: `#1a1a2e` (charcoal)
- Accent: `#f5a623` (amber)
- Text: `#f5f0e8` (cream)
- Muted text: `rgba(245, 240, 232, 0.50)`
- Card background: `rgba(255, 255, 255, 0.045)`
- Card border: `rgba(245, 166, 35, 0.18)`
- Nav height: `60px` (fixed, full viewport width)
- Fonts: **Playfair Display** (headings) + **Inter** (body) from Google Fonts
- CSS opacity transitions between screens (`0.35s ease`)
- No external images — all illustrations are inline CSS/SVG

---

## `index.html` — The Quiz App

Single HTML file. Loads `beers.js` then `algorithm.js` via `<script src>`. Contains all CSS and JS inline.

### Screen System

Three `<div class="screen">` elements stacked absolutely inside `#app`:

```css
#app { position: fixed; top: var(--nav-h); left: 0; right: 0; bottom: 0; }

.screen {
  position: absolute; inset: 0;
  overflow-y: auto;
  opacity: 0; pointer-events: none;
  transition: opacity 0.35s ease;
}
.screen.active { opacity: 1; pointer-events: all; }
```

Only `.active` is visible. `showScreen(name)` toggles `.active` on the target and off all others.

### App State Variables

```javascript
let state          = null;  // BeerAlgo quiz state object
let currentBeer    = null;  // Alcoholic beer currently shown in the quiz
let currentCluster = null;  // BEER_CLUSTERS entry for the current beer's cluster
let topMatches     = [];    // populated by renderResults(), array of 3
let activeTab      = 0;     // 0–2, currently selected results tab
```

---

### Screen 1 — Intro (`#screen-intro`)

- App name, tagline, one-sentence explanation
- **Beer mug SVG illustration** — a wide cylindrical glass stein with a handle on the right, filled with a golden amber gradient (`#f4b32e` → `#e2941a` → `#c2790c`), a generous cream foam head (`#f5f0e8`) overflowing the rim with tapered drips down the sides, `0%` in dark serif on the front, a few rising bubble circles, and a soft translucent glass highlight down the left. No external images. Inline SVG, `width="190" height="220" viewBox="0 0 190 220"`. Handle is a stroked C-loop; the glass body is a rounded-corner path; foam = overlapping cream ellipses + 3 tapered drip paths. (Replaced the earlier brown bottle SVG.)
- **Two CTAs side by side** (stack vertically on mobile):
  - Primary: `<button id="btn-start">Take the Quiz</button>` — amber, calls `startQuiz()`
  - Ghost/outline: `<a href="blog-beginners-guide.html">Read the Beginner's Guide</a>` — links to article, no JS needed

---

### Screen 2 — Quiz (`#screen-quiz`)

- Top bar: back button (hidden on first question) + NA reminder. No progress label or question counter.
- **Cluster card**: cluster name in amber caps, cluster description in muted text, question text `"How do you feel about beers like X, Y, or Z?"` where X/Y/Z are representative beers from that cluster.
- **Four SVG face rating buttons** in a row:
  - All share: identical dot eyes (`cx=35/65 cy=38 r=5.5`, white fill), `stroke-width=5` mouths
  - **Dislike** — red (`#c0392b`), frown: `M 32 68 Q 50 53 68 68`
  - **Meh** — yellow (`#e6a800`), flat line: `x1=32 y1=66 x2=68 y2=66`
  - **Like** — light green (`#6dbf67`), gentle smile: `M 32 64 Q 50 78 68 64`
  - **Love** — bright green (`#27ae60`), filled white semicircle teeth smile: `M 26 62 L 74 62 Q 50 86 26 62 Z` (dot eyes, no cheeks)
- **Live % match + recommendation row** (`#match-rec-row`, containing `#live-match-pct` and `#btn-get-rec`) — positioned **directly below the four faces** (above the skip link). Hidden until 5 non-null answers, then fades in as a unit: the `% Match` figure ("Top match confidence") in amber Playfair Display on the left and the outlined **"Give Me My Recommendation →"** button on the right. The % updates after every subsequent non-null rating; clicking the button goes straight to results regardless of how many questions remain. Visibility is driven by toggling `.visible` on `#match-rec-row`.
- **Skip link** — subtle text button below the match row (`btn-skip`), records `null`
- **Beginner's guide link** — small muted text at bottom: `"New to NA beer? Read our beginner's guide ↗"`, opens `blog-beginners-guide.html` in new tab, unobtrusive

**Back button:** calls `BeerAlgo.undoLastAnswer(state)` then `advanceToNextBeer()`. Hidden when `state.history.length === 0`.

**Pointer-events note:** `.match-rec-row.visible` sets `pointer-events: all`, which re-enables itself even while its (inactive, `opacity:0`) screen has `pointer-events: none`. `showScreen()` therefore removes `.visible` from the row whenever navigating **away** from the quiz, so a leftover visible row can't sit over and intercept clicks on the intro/results screens. Re-entering the quiz recomputes it via `updateLiveMatch()`.

**Routing logic in `handleRating`:**
```javascript
BeerAlgo.recordAnswer(state, currentBeer.id, ratingValue);
advanceToNextBeer();
if (!currentBeer) renderResults();   // exhausted all 25 clusters → auto-results
else              renderQuestion(true); // continue quiz
```

The quiz has no forced stopping point — the user answers as many cluster questions as they want (up to 25, which is the total cluster count) and clicks "Give Me My Recommendation" whenever they feel ready (after meeting the 5-answer threshold).

---

### Screen 3 — Results (`#screen-results`)

- Back button — calls `BeerAlgo.undoLastAnswer(state)`, returns to quiz
- Eyebrow: "Your perfect NA brew is..."
- **Three tabs** (`#1 Match`, `#2 Match`, `#3 Match`) — populated from `BeerAlgo.getTopMatches(state, 3)`. Active tab highlighted in amber.
- Each tab shows (all populated by `renderTab(idx)`):
  - **Beer image** (`#result-image-wrap`, built by `buildBeerImage(beer)`) — fixed-height (180px), centered, rounded, `object-fit: contain` product photo at the top of the tab, above the name. Uses the beer's `imageUrl` (see beer schema). **Graceful fallback:** if `imageUrl` is empty, or the `<img>` fails to load (`onerror` — 404, blocked hotlink, network error), JS swaps in a styled `.result-image-placeholder` div showing the beer **name + brand** in amber-on-dark. A broken-image icon is never shown. Placeholder text is set via `textContent` (safe for names like "Henry & Sally").
  - Beer name (Playfair Display, large)
  - **% Match score** (`#result-match-pct`) — amber, rescaled from raw cosine similarity to a 50–100% display range so all results feel meaningful. Formula: `Math.round(50 + score * 50) + '% Match'` (cosine score of 0 → 50%, score of 1 → 100%).
  - Brand, style badge, country
  - Description paragraph
  - Explanation sentence (italic amber, from `generateExplanation`)
  - **Horizontal flavor bar chart** — 8 dimensions, bars animate in with staggered `setTimeout` delay, bars fill to `(rating/10)*100%`
  - **"Find It Online ↗"** button — outlined, opens Google search in new tab:

    ```javascript
    const nameEnc  = encodeURIComponent(beer.name).replace(/%20/g, '+');
    const brandEnc = encodeURIComponent(beer.brand).replace(/%20/g, '+');
    href = `https://www.google.com/search?q=buy+${nameEnc}+${brandEnc}+non-alcoholic+beer`;
    ```

    > **Monetization note:** Once Amazon Associates (or other affiliate programs) are approved, a `buyUrl` field will be added to each NA beer object in `beers.js`. The button should then use `beer.buyUrl` if present, falling back to the Google search URL if not. Do not implement this until affiliate approval.

- **Beginner's guide banner** — amber-tinted (`rgba(245,166,35,0.15)` background), below flavor chart, above Start Over: "New to NA beer? Learn more before you buy." + "Read our beginner's guide →" linking to `blog-beginners-guide.html`
- **Start Over button** — returns to intro screen; fresh `createState()` happens on the next "Take the Quiz" click

---

### Key JS Functions in `index.html`

```javascript
startQuiz()              // createState, advanceToNextBeer, hide live-match + rec btn, showScreen('quiz')
advanceToNextBeer()      // sets currentBeer + currentCluster atomically via getNextBeer
updateLiveMatch()        // show/hide #live-match-wrap and #btn-get-rec; update pct from getTopMatches(1)
renderQuestion(fade)     // show/hide back btn, apply cluster card content, updateLiveMatch
buildFlavorBars(containerId, beer) // builds 8 animated bar rows into a container element
renderTab(idx)           // update tab buttons, populate content, set Google URL, buildFlavorBars
renderResults()          // getTopMatches(3), renderTab(0), showScreen('results')

handleRating(value)      // recordAnswer → advanceToNextBeer → renderQuestion or renderResults if exhausted
handleSkip()             // recordAnswer(null) → advanceToNextBeer → renderQuestion or renderResults if exhausted
handleQuizBack()         // undoLastAnswer → advanceToNextBeer → renderQuestion(false)
handleResultsBack()      // undoLastAnswer → advanceToNextBeer → renderQuestion(false) → showScreen('quiz')
```

---

## `blog.html`

**Featured hero card** at the top (full content width, taller amber-gradient hero with a "★ Featured" chip) spotlighting the Beginner's Guide, followed by a "More from the Blog" two-column card grid (single column on mobile). Six articles total, all live — the featured guide plus a 5-card grid (newest first):
1. **A Beginner's Guide to Non-Alcoholic Beer** (featured) — `blog-beginners-guide.html`
2. **Curious About Non-Alcoholic Beer? Three Tips To Try One** (Getting Started, newest) — `blog-three-tips.html`
3. **NA Beer vs. Regular Beer — What's Actually Different?** — `blog-na-vs-regular.html`
4. **The Best NA Beers to Try If You Love Lagers** — `blog-lager-lovers.html`
5. **Dry January and Beyond** — `blog-dry-january.html`
6. **The Rise of Craft NA Brewing** — `blog-craft-na-brewing.html`

Grid cards carry an amber gradient hero placeholder, category badge, title, date (spread across the last ~6 months), excerpt, and a Read More link.

---

## `about.html`

Normal page flow (not a fixed-screen app). Sections:
- About hero, Why We Built This, How It Works (CSS/SVG 3-step flow diagram), Rating Scale (table), Database stats, **Where We're Headed** (NAB umbrella brand), CTA banner

Content reflects the current app behavior: rate **at least 5** beer-style clusters (cluster-based quiz — "beers like X, Y, or Z"), receive your **top 3** NA matches each with a **percentage match score**. The "Where We're Headed" section introduces **NAB (Non-Alcoholic Beverages)** as the umbrella brand, with the NA Spirits Finder named as the next expansion.

---

## `blog-beginners-guide.html`

**Rewritten** to a warm, first-person "I used to reject NA beer too" narrative. Nine numbered `.article-h2` sections (What is NA beer? / Is 0.0% the same? / Does it taste like real beer? / How is it different? / What kinds are available? / Is it easy to find? / Is it healthier? / When does it make sense? / What should I try first?) plus intro and a "The bottom line" close. Section 5 uses an inline-styled `<ul>` of beer styles. Deliberately names **no specific NA beers** and uses no `beer-name` highlights. Page layout, nav, hero, and CTA (`index.html`) are unchanged — only the article body was swapped.

---

## `blog-three-tips.html`

Short "Getting Started" post — **Curious About Non-Alcoholic Beer? Three Tips To Try One**. Three numbered `.article-h2` tips (start with a style you already like / drink it properly cold / try it in a real beer moment) plus intro and a "No manifesto needed" close. Same layout, nav, hero style, typography, and bottom CTA as the other posts (built from the shared article template). Deliberately names **no specific NA beers** and uses no `beer-name` highlights. Linked from `blog.html` as the newest grid card (category "Getting Started").

---

## `blog-craft-na-brewing.html`

Full article on the rise of craft non-alcoholic brewing. Covers the craft NA movement, key breweries leading the space, quality improvements, and the cultural shift driving adoption. Same visual design and nav as the rest of the site. CTA links back to `index.html` and/or `blog.html`.

---

## `blog-na-vs-regular.html`

Full article comparing NA beer to regular beer. Covers what alcohol contributes, which styles translate best, the honest differences (mouthfeel, warmth, freshness), and a styled **comparison table** (`.comparison-table`) with verdict badges. NA beers named throughout via `class="beer-name"`. CTA links to `index.html`.

---

## `blog-lager-lovers.html`

Full article for casual lager drinkers (Coors Light / Bud / Corona / Miller Lite). Tiered recommendations from familiar picks up to craft options, each NA beer in a `.beer-entry` card. Each entry includes a **placeholder buy link** — `<a href="#" class="buy-link">[Buy Link Coming Soon]</a>` — styled subtly so the affiliate-link structure is in place ahead of approval. CTA links to `index.html`.

---

## `blog-dry-january.html`

Full article on cutting back without giving up the experience — empathetic, non-preachy tone. Covers why people cut back, how NA beer fits, style-matched picks, social-situation tips, and the "beyond January" reframe. Has a **mid-article inline CTA** (`.inline-cta`) plus the closing CTA, both linking to `index.html`. NA beers named via `class="beer-name"`.

---

## SEO & Discovery

Every HTML page carries a consistent SEO block, inserted between `<title>` and the font `preconnect` links:
- **`<meta name="description">`** — unique, hand-written per page
- **`<link rel="canonical">`** — absolute `https://nabfinder.com/...` URL
- **Open Graph** — `og:type` (`website` for index/blog/about, `article` for posts), `og:site_name`, `og:title`, `og:description`, `og:url`, `og:image`
- **Twitter card** — `twitter:card` (`summary`), `twitter:title`, `twitter:description`, `twitter:image`
- **Favicon** — `<link rel="icon" type="image/svg+xml" href="favicon.svg">` (relative path so it works both via file:// and when served)

All pages already carried `<html lang="en">` and `<meta name="viewport">`; `og:image`/`twitter:image` point at `favicon.svg` (the site has no raster images).

- **`favicon.svg`** — 64×64 viewBox: charcoal (`#1a1a2e`) rounded tile, faint amber ring, bold amber `0%` in Playfair-style serif.
- **`robots.txt`** — `Allow: /`, disallows `/tests/` and `/test.html`, references the sitemap.
- **`sitemap.xml`** — lists all 9 indexable pages (home, blog, about, 6 posts) with `changefreq`/`priority`; posts include `lastmod`. Excludes `test.html` and the `tests/` dir.

> Domain is `nabfinder.com`. The absolute URLs in canonical/OG/sitemap assume that origin. If the domain changes, update those references (and `robots.txt` sitemap line) across all pages.

---

## Beer Database (`beers.js`)

### Globals Exported

- `ALCOHOLIC_BEERS` — array of 100 beers used as quiz questions
- `NA_BEERS` — array of 100 non-alcoholic beers used as recommendations
- `BEER_DATABASE` — `{ alcoholic: ALCOHOLIC_BEERS, nonAlcoholic: NA_BEERS }`

### Beer Schema (same for both arrays)

```javascript
{
  id: "stone-ipa",              // kebab-case, unique — used as key throughout algorithm
  name: "Stone IPA",
  brand: "Stone Brewing",
  style: "American IPA",
  country: "USA",
  description: "One sentence description.",
  ratings: {
    hoppiness:   9,   // all dimensions rated 1–10
    bitterness:  9,
    sweetness:   2,
    maltiness:   3,
    body:        6,
    carbonation: 6,
    roastiness:  1,
    fruitiness:  4
  },
  imageUrl: "https://..."  // NA_BEERS only — product image, or "" (empty). See note below.
  // buyUrl: "https://..."  ← NOT YET ADDED. Will be added per-beer once affiliate
  //                           programs are approved. Falls back to Google search if absent.
}
```

**`imageUrl` field (NA_BEERS only).** Every one of the 100 NA beers carries an `imageUrl` string. Populated best-effort from **Open Food Facts** (`images.openfoodfacts.org`, hotlink-friendly) via a lookup that verified each URL returns a 200 image before keeping it — ~33 are populated, the rest are `""`. The results screen shows the image when present and falls back to a branded name+brand placeholder otherwise (and on any load error), so empties and dead links are both handled gracefully (see Screen 3). Alcoholic beers have **no** `imageUrl` (they're never shown as recommendations). To add more images later, drop verified URLs into the empty fields — same drop-in pattern as the planned `buyUrl`.

### Alcoholic Beer Style Breakdown (100 beers total)

| Style                       | Count |
|-----------------------------|-------|
| American IPA                | 12    |
| Hazy / NEIPA                | 8     |
| West Coast IPA              | 5     |
| Lager                       | 10    |
| Pilsner                     | 6     |
| Pale Ale                    | 8     |
| Stout                       | 10    |
| Porter                      | 5     |
| Wheat / Hefeweizen          | 8     |
| Sour / Lambic               | 8     |
| Belgian                     | 6     |
| Amber / Red                 | 5     |
| Light / Approachable Craft  | 4     |
| Session IPA                 | 5     |

Light/Approachable Craft: Kona Big Wave Golden Ale, Goose Island 312 Urban Wheat Ale, Leinenkugel's Summer Shandy, Bud Light. **No hard seltzers** (White Claw, Truly, Vizzy explicitly excluded).

### NA Beer Brands (100 beers total)

Athletic Brewing (8), Bravus Brewing (9), Gruvi (7), Mikkeller (6), Partake Brewing (6), BrewDog (5), Big Drop Brewing (5), Wellbeing Brewing (5), Drop Bear Beer Co. (4), Clausthaler (4), Nirvana Brewery (4), Untitled Art (3), Surreal Brewing (3), Heineken/major international (4), German wheat/hefe (4), German pilsner/lager (4), Guinness 0.0, Lagunitas IPNA, Brooklyn Special Effects, Belgian (Leffe 0.0, Hoegaarden 0.0, Jupiler 0.0), Japanese (Suntory, Asahi, Kirin), European international (Carlsberg, Peroni, Estrella, Birra Moretti), UK premium (Lucky Saint, Freestar, Innis & Gunn), Wellbeing Cathedral Porter, Samuel Adams Just the Haze.

---

## Algorithm (`algorithm.js`)

### Pattern

IIFE that exports to `window`:

```javascript
(function(global) {
  // ... all code ...
  global.BeerAlgo = { ... };
  global.testAlgorithm = function() { ... };
  global.RATINGS = { LOVE: 1.0, LIKE: 0.33, MEH: -0.33, DISLIKE: -1.0, SKIP: null };
})(typeof window !== 'undefined' ? window : global);
```

### Constants

```javascript
const DIMS = ['hoppiness', 'bitterness', 'sweetness', 'maltiness',
              'body', 'carbonation', 'roastiness', 'fruitiness'];

const CENTER = 5.5;                          // subtracted from all 1–10 ratings
const SKIP_FALLBACK_THRESHOLD = 3;           // consecutive skips → restrict to Tier 1 clusters
const MAX_PROFILE_MAG = Math.sqrt(8) * 4.5; // ≈ 12.73, used for confidence normalisation

const RATINGS = {
  LOVE:    1.0,
  LIKE:    0.33,
  MEH:    -0.33,
  DISLIKE: -1.0,
  SKIP:    null    // null = "haven't tried / don't remember"
};
```

### Rating Scale — Critical Distinction

**Meh ≠ Skip.** This is the most important design decision in the codebase.

| Rating  | Value  | Meaning                        | Counts toward quiz? | Affects profile? |
|---------|--------|--------------------------------|---------------------|------------------|
| Love    |  1.0   | Really loved it                | Yes                 | Yes (strong +)   |
| Like    |  0.33  | Pretty good                    | Yes                 | Yes (weak +)     |
| Meh     | -0.33  | Tried it, didn't like it much  | Yes                 | Yes (weak −)     |
| Dislike | -1.0   | Actively disliked it           | Yes                 | Yes (strong −)   |
| Skip    |  null  | Haven't tried / don't remember | **No**              | **No**           |

Meh = -0.33 contributes a soft negative signal. On a beer rated 9 hoppiness, Meh pushes the profile away from hoppiness by 0.33 × 3.5 = 1.155 units (vs. Dislike's 1.0 × 3.5 = 3.5 units).

### Cluster System

The 100 alcoholic beers are grouped into **25 clusters** based on style and flavor profile. Each cluster has:
- A name (shown in amber caps on the quiz card)
- A description (shown in muted text below the name)
- A popularity tier (1, 2, or 3) — controls when the cluster is eligible to be asked

Clusters are defined in `BEER_CLUSTERS` (inside `algorithm.js`). The quiz presents one cluster per question, asking about 3–4 representative beers from that cluster.

### State Object

```javascript
{
  answers: [],          // [{beerId: string, value: 1.0|0.33|-0.33|-1.0|null}]
  history: [],          // deep-copied snapshots of answers, one per recordAnswer call (for undo)
  consecutiveSkips: 0,  // current streak of null answers
  totalSkips: 0,        // lifetime null answer count
  questionCount: 0      // non-null answers only — the "quiz progress" counter
}
```

### Taste Profile Math

```javascript
function buildTasteProfile(answers) {
  const nonNull = answers.filter(a => a.value !== null);
  if (nonNull.length === 0) return null;

  let totalWeight = 0;
  nonNull.forEach(({ value }) => { totalWeight += Math.abs(value); });
  if (totalWeight === 0) return null;

  const profile = {};
  DIMS.forEach(dim => {
    let sum = 0;
    nonNull.forEach(({ beerId, value }) => {
      const beer = ALCOHOLIC_BEERS.find(b => b.id === beerId);
      sum += value * (beer.ratings[dim] - CENTER);
    });
    profile[dim] = sum / totalWeight;
  });

  return profile;
}
```

`profile[dim]` ranges from -4.5 to +4.5. Positive = user prefers above-average for that dimension.

### Confidence

```javascript
function calculateConfidence(profile) {
  if (!profile) return 0;
  const magSq = DIMS.reduce((sum, d) => sum + profile[d] ** 2, 0);
  return Math.min(1, Math.sqrt(magSq) / MAX_PROFILE_MAG);
}
```

0 = no signal (all Meh or empty), 1 = maximum directional clarity.

### Question Selector (`getNextBeer`)

Operates on **clusters** (not individual beers). Returns the most distinctive beer within the chosen cluster.

Rules applied in order:

1. **Tier gating** — based on `state.answers.length` (0-indexed question slot):
   - Q1–2 (`answers.length < 2`): Tier 1 clusters only
   - Q3–4 (`answers.length < 4`): Tier 1 + Tier 2 clusters
   - Q5+ all tiers

2. **Skip fallback** (`consecutiveSkips >= 3`): further restrict the tier pool to Tier 1.

3. **No profile yet** (all answers null): pick the unanswered cluster with highest avg `sum(|dim - CENTER|)`.

4. **Normal case** (orthogonality scoring over the tier pool):
   - `clusterAvgCentered(id)` = average of all beers' centered ratings for that cluster
   - Score = `sqrt(orthogonalSq) + 0.15 * sqrt(clusterMagSq)`
   - Maximises new flavor-space information (orthogonal component) with a distinctiveness bonus.

5. **Within chosen cluster**: return `mostDistinctiveBeer(clusterId)` — highest `sum(|dim - CENTER|)`.

`getNextBeer` returns `null` when all 25 clusters have been answered — the UI uses this to auto-navigate to results.

### Cosine Similarity Matching (`getTopMatches`)

```javascript
function getTopMatches(state, n) {
  const profile = buildTasteProfile(state.answers);

  // All-skip fallback
  if (!profile) {
    const fallback = NA_BEERS.find(b => b.id === 'athletic-run-wild');
    return [{ beer: fallback, score: 0, explanation: '...' }];
  }

  const scored = NA_BEERS.map(beer => {
    const centered = {};
    DIMS.forEach(d => centered[d] = beer.ratings[d] - CENTER);

    const dot        = DIMS.reduce((s, d) => s + profile[d] * centered[d], 0);
    const profileMag = Math.sqrt(DIMS.reduce((s, d) => s + profile[d] ** 2, 0));
    const beerMag    = Math.sqrt(DIMS.reduce((s, d) => s + centered[d] ** 2, 0));

    const score = (profileMag === 0 || beerMag === 0) ? 0 : dot / (profileMag * beerMag);
    return { beer, score };
  });

  scored.sort((a, b) => b.score - a.score);

  // Pick #1 = single best cosine match, with the "within 0.01 → prefer higher
  // flavor variance" tiebreaker (unchanged). getTopMatches(state, 1) short-circuits
  // here so the live % match display is unaffected by the diversity pass below.

  // Picks #2..n = Maximal Marginal Relevance (MMR) over a pool of the strongest
  // matches (top POOL_SIZE = 15). Each further pick maximizes:
  //   MMR = LAMBDA * relevance − (1 − LAMBDA) * maxSimilarityToAlreadyPicked
  // relevance = cosine(profile, beer); beer-to-beer similarity = cosine of the two
  // centered rating vectors. LAMBDA = 0.6.

  return picked.slice(0, n).map(({ beer, score }) => ({
    beer,
    score,
    explanation: generateExplanation(profile, beer)
  }));
}
```

**Top-3 diversity (MMR).** Naive "top N by cosine" surfaced near-identical beers (the same style clustered together), so the three recommendations felt interchangeable. The current logic keeps **#1** as the single best cosine match (with the variance tiebreaker), then selects **#2 and #3** with **Maximal Marginal Relevance**: candidates are drawn from a pool of the 15 strongest matches (so every pick stays a genuinely good match), and each subsequent pick is penalized for being too similar to the already-picked beers (`LAMBDA = 0.6` balances relevance vs. diversity). The result is three solid but distinct options — e.g. a stout lover gets Stout / Dark Ale / Smoked Porter, a lager lover gets Mexican Lager / Lager / Light Lager — rather than three variants of one beer. `getTopMatches(state, 1)` (used by the live % match) short-circuits before the MMR pass, so that path is unchanged. Each beer's centered vector + magnitude are cached during scoring and reused for the beer-to-beer similarity, so there's no extra pass.

**Known behavior**: The #1 variance tiebreaker can still cause the top result to show a slightly lower raw cosine score than a runner-up. This is intentional — the more distinctive beer is the better recommendation. Because of MMR, #2/#3 are also not necessarily the 2nd/3rd highest raw cosine scores — they're the best *diverse* strong matches.

**Display rescaling**: Raw cosine scores are rescaled from their natural range to 50–100% for display, so results always read as meaningful match percentages. Formula used in the UI: `Math.round(50 + score * 50) + '% Match'`.

### Quiz Completion Rule

```javascript
function isReadyToRecommend(state) {
  return state.questionCount >= MIN_ANSWERS; // true when questionCount >= 5
}
```

`isReadyToRecommend` drives both the UI gate (the live match display and "Give Me My Recommendation" button become visible after 5 non-null answers) and `testAlgorithm()` in `test.html`.

### `recordAnswer` Logic

```javascript
function recordAnswer(state, beerId, value) {
  state.history.push(JSON.parse(JSON.stringify(state.answers)));

  if (value === null) {
    state.consecutiveSkips++;
    state.totalSkips++;
    // questionCount NOT incremented
  } else {
    state.consecutiveSkips = 0;
    state.questionCount++;
  }

  state.answers.push({ beerId, value });
}
```

### `undoLastAnswer` Logic

```javascript
function undoLastAnswer(state) {
  if (state.history.length === 0) return;
  state.answers = state.history.pop();
  state.questionCount      = state.answers.filter(a => a.value !== null).length;
  state.totalSkips         = state.answers.filter(a => a.value === null).length;
  state.consecutiveSkips   = 0;
  for (let i = state.answers.length - 1; i >= 0; i--) {
    if (state.answers[i].value === null) state.consecutiveSkips++;
    else break;
  }
}
```

---

## Public API — `window.BeerAlgo`

```javascript
// Rating constants
BeerAlgo.RATINGS
// → { LOVE: 1.0, LIKE: 0.33, MEH: -0.33, DISLIKE: -1.0, SKIP: null }

// Create a fresh quiz session
const state = BeerAlgo.createState();
// → { answers: [], history: [], consecutiveSkips: 0, totalSkips: 0, questionCount: 0 }

// Get the next beer to show the user
const beer = BeerAlgo.getNextBeer(state);
// → beer object from ALCOHOLIC_BEERS

// Record the user's response
BeerAlgo.recordAnswer(state, 'stone-ipa', BeerAlgo.RATINGS.LOVE);
BeerAlgo.recordAnswer(state, 'coors-light', BeerAlgo.RATINGS.SKIP); // null

// Undo the last answer (back button)
BeerAlgo.undoLastAnswer(state);

// Check if base quiz is complete (5 non-null answers)
BeerAlgo.isReadyToRecommend(state);
// → true when state.questionCount >= 5

// Get top N recommendations
const matches = BeerAlgo.getTopMatches(state, 3);
// → [{ beer: {...}, score: 0.87, explanation: "..." }, ...]

// Lower-level utilities
const profile = BeerAlgo.buildTasteProfile(state.answers);
// → { hoppiness: 2.1, bitterness: 1.8, ... } or null if all-skip

const confidence = BeerAlgo.calculateConfidence(profile);
// → float 0.0 to 1.0

const confidence2 = BeerAlgo.getConfidence(state);
// → convenience wrapper: buildTasteProfile + calculateConfidence in one call

const explanation = BeerAlgo.generateExplanation(profile, beer);
// → "Matched on your preference for hoppy, bitter beers with low sweetness."
```

---

## Testing

### Browser test harness (`test.html`)

Open `test.html` in a browser, open the console (F12 or Cmd+Option+J), and run:

```javascript
testAlgorithm()
```

This runs 5 scenarios + 9 unit tests:

1. **IPA Lover** — loves hoppy/bitter beers → expects Athletic Free Wave or similar hoppy NA
2. **Stout Lover** — loves dark/roasty beers → expects Guinness 0.0 or similar dark NA
3. **Light Lager Fan** — loves light/crisp beers → expects Heineken 0.0 or similar
4. **Sour/Wheat Fan** — loves fruity, tart beers → expects a fruity or wheat NA
5. **All Skips** — 5 consecutive skips then 5 real answers → confirms skip counting, fallback, and eventual recommendation

Unit tests cover: profile math, confidence calculation, skip counting, question count, undo, all-skip fallback, isReadyToRecommend boundaries.

### Persona report (`tests/persona-report.js`)

A Node.js script that runs a set of named taste personas through the full recommendation algorithm and generates a human-readable HTML report at `tests/persona-report.html`. Useful for sanity-checking that the algorithm produces sensible results across diverse taste profiles.

```bash
cd tests
node persona-report.js   # generates persona-report.html
```

Open `tests/persona-report.html` in a browser to review results.

---

## Automated End-to-End Tests (`tests/`)

Playwright test suite that drives a real browser against a locally-served copy of the site.

### Setup & running

```bash
cd tests
npm install                # installs @playwright/test and serve
npx playwright install     # downloads browser binaries (first run only)
npx playwright test        # run all 7 flows headless
npx playwright test --ui   # open Playwright UI for step-by-step inspection
npx playwright test --headed # watch the browser as tests run
```

The config (`tests/playwright.config.js`) automatically starts `npx serve ..` on port 3000 before running tests, so no manual server step is needed.

### Test flows

| # | Flow | What it verifies |
|---|------|-----------------|
| 1 | Answer 5 questions → live match updates → get recommendation | Rec button hidden then shown; % match updates; 3 result tabs; Find It Online |
| 2 | Answer 10 questions without interruption | No forced stops; quiz is continuous; match updates |
| 3 | Skip 5 then answer 1 real | Skips don't unlock rec button or update match; 5 real answers needed |
| 4 | Back from results → re-answer → new results | Back undoes last answer; re-answer refreshes results |
| 5 | Start Over | Returns to intro; fresh quiz resets and hides rec button |
| 6 | Nav links | All 4 pages navigable; active nav state correct on each page |
| 7 | Answer all 25 clusters | Exhausting all clusters auto-navigates to results with no interruption |

### Key helpers in `e2e.spec.js`

```javascript
rate(page, rating)       // click face button + wait 400 ms for animations
rateN(page, n, rating)   // repeat rate() n times
startQuiz(page)          // goto /, click Take the Quiz, assert quiz screen active
expectScreen(page, name) // assert #screen-{name} has .active class
```

---

## Known Behaviors / Design Decisions

1. **The first question always comes from Tier 1 clusters**, selecting the most flavor-distinctive Tier 1 cluster via orthogonality scoring. Q1–2 are Tier 1 only, Q3–4 Tier 1+2, Q5+ all tiers.

2. **Tiebreaker can reorder by cosine score** — if the top two NA matches are within 0.01 cosine similarity, the more flavor-distinctive beer wins even if its raw score is fractionally lower. This is intentional and correct behavior.

3. **Meh = -0.33, not 0** — Meh is a real answer with a weak negative signal. A user who says Meh to hoppy beers will be pushed (gently) toward less-hoppy NA recommendations.

4. **Skip is null throughout** — any `value === null` check in the codebase means Skip. There is no other use of null in the answers array.

5. **Profile can be null** — `buildTasteProfile` returns null if all answers are Skip. `getTopMatches` handles this by returning Athletic Run Wild IPA as a safe fallback.

6. **No forced stopping point** — the quiz flows continuously. The live match display and "Give Me My Recommendation" button become available after 5 non-null answers. If the user answers all 25 clusters, the quiz auto-navigates to results. There is no refinement screen, no milestone interruptions, and no `REFINEMENT_INTERVAL` or `MAX_QUESTIONS` constant.

7. **Results back button behaviour** — Calls `undoLastAnswer` and returns to quiz. The undo drops `questionCount` by 1. If the user had exactly 5 answers the live match row disappears (back below the 5-answer threshold) until they answer again.

8. **`buyUrl` field is not yet in `beers.js`** — When affiliate programs are approved, a `buyUrl` string will be added to each NA beer object. The "Find It Online" button in `renderTab()` should check `beer.buyUrl` first, falling back to the Google search URL. Do not add `buyUrl` fields until affiliate approval is confirmed.

9. **Match % is display-rescaled** — Raw cosine similarity scores are remapped to 50–100% for display. This is a UI-layer transformation only; the underlying algorithm still uses and sorts by raw cosine scores.

10. **Top-3 recommendations are diversified (MMR)** — Only **#1** is the pure best cosine match. **#2 and #3** are chosen by Maximal Marginal Relevance from the 15 strongest matches, penalizing similarity to already-picked beers (`LAMBDA = 0.6`), so the three results span more flavor variety instead of being near-duplicates. See `getTopMatches`. `getTopMatches(state, 1)` skips this pass, so the live % match is unaffected.

11. **Beer images fail safe** — NA beers carry an `imageUrl` (best-effort, from Open Food Facts; ~33/100 populated, rest `""`). The results screen shows the image if present and loadable; otherwise (empty URL, 404, blocked hotlink, network error via `onerror`) it renders a branded name+brand placeholder. A broken-image icon is never shown.

12. **Live % match row lives below the faces & self-clears on screen change** — `#match-rec-row` sits below the four rating faces. Because `.match-rec-row.visible` re-enables its own `pointer-events`, `showScreen()` strips `.visible` when leaving the quiz so a leftover row can't intercept clicks on the intro/results screens.

---

## Future Work / Backlog

### NA Spirits Finder
Next expansion under the **NAB** (Non-Alcoholic Beverages) umbrella brand. Follows the same quiz + recommendation format as the beer finder but for non-alcoholic spirits (gin alternatives, whiskey alternatives, rum alternatives, etc.). Would be a separate app at a new subdomain or route, sharing the same visual design system.

### Affiliate Links
Once Amazon Associates (or other affiliate programs) are approved, add a `buyUrl` field to each NA beer object in `beers.js`. The "Find It Online" button in `renderTab()` already has a fallback pattern ready — it will use `beer.buyUrl` when present and fall back to the Google search URL otherwise. Do not implement until approval is confirmed.

### User Feedback Mechanism
A lightweight way for users to rate the quality of their recommendation (e.g., "Was this a good match?") after receiving results. Could be as simple as a thumbs up/down logged to a free analytics endpoint, or a short follow-up form. Useful for validating the algorithm's real-world accuracy.

### More Blog Posts
Planned topics:
- NA beer pairing with food
- Seasonal NA beers (summer/winter picks)
- Brand spotlights (Athletic Brewing, Mikkeller, etc.)
- NA beer for athletes / fitness-focused drinkers
- How to host a sober-curious gathering

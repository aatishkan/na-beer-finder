// =============================================================================
// NA Beer Finder — Algorithm Module
// =============================================================================
// Load this file AFTER beers.js. It expects ALCOHOLIC_BEERS and NA_BEERS
// to already be defined in the global scope.
//
// Quick start:
//   1. Open test.html in a browser (or paste both files in the console)
//   2. Run: testAlgorithm()
//
// Full API (exposed on window.BeerAlgo):
//   BeerAlgo.createState()                   — start a new quiz
//   BeerAlgo.getNextBeer(state)              — get the next question beer
//   BeerAlgo.recordAnswer(state, id, value)  — record a rating (see RATINGS) or null for skip
//   BeerAlgo.undoLastAnswer(state)           — go back one question
//   BeerAlgo.getTopMatches(state, n)         — top n NA beer matches
//   BeerAlgo.isReadyToRecommend(state)       — true once enough real answers exist
//   BeerAlgo.getConfidence(state)            — profile clarity score 0–1
//   testAlgorithm()                          — run console demo scenarios
//
// Rating scale (also exposed as BeerAlgo.RATINGS):
//   Love    =  1.0   strong positive signal
//   Like    =  0.33  mild positive signal
//   Meh     = -0.33  mild negative signal — tried it, neutral-to-negative
//   Dislike = -1.0   strong negative signal
//   Skip    =  null  haven't tried / don't remember — zero weight, ignored

(function (global) {
  'use strict';

  // ── Constants ────────────────────────────────────────────────────────────────

  // The 8 flavor dimensions every beer is rated on (1–10 scale)
  const DIMS = [
    'hoppiness', 'bitterness', 'sweetness', 'maltiness',
    'body',      'carbonation', 'roastiness', 'fruitiness'
  ];

  // Center of the 1–10 rating scale. Subtracting this puts flavors on a
  // -4.5 to +4.5 scale where 0 = perfectly average for that dimension.
  const CENTER = 5.5;

  // After this many consecutive null answers, restrict candidates to the
  // POPULAR_IDS list so the user is more likely to have tried them.
  const SKIP_FALLBACK_THRESHOLD = 3;

  // Quiz length rule: recommend as soon as the user has given 5 non-null answers.
  const MIN_ANSWERS = 5;
  const MAX_ANSWERS = 5;

  // Exposed rating scale — import these in the UI so the values live in one place.
  const RATINGS = {
    LOVE:    1.0,
    LIKE:    0.33,
    MEH:    -0.33,
    DISLIKE: -1.0,
    SKIP:    null    // sentinel — not a number, handled specially everywhere
  };

  // Clusters are tiered by how widely recognised they are:
  //   popularityTier 1 — casual drinker familiar (Q1–2 only)
  //   popularityTier 2 — craft beer familiar     (Q3–4 onward)
  //   popularityTier 3 — enthusiast familiar      (Q5+  onward)
  // The tier field lives on each BEER_CLUSTERS entry.

  // ── Utility Math ─────────────────────────────────────────────────────────────

  // Subtract CENTER from every dimension so the 1–10 scale becomes -4.5 to +4.5.
  // Positive = "more than average", negative = "less than average".
  function centerRatings(ratings) {
    const out = {};
    DIMS.forEach(d => { out[d] = ratings[d] - CENTER; });
    return out;
  }

  // Dot product of two 8-dim objects
  function dot(a, b) {
    return DIMS.reduce((sum, d) => sum + a[d] * b[d], 0);
  }

  // Squared magnitude of an 8-dim vector
  function magSq(v) {
    return DIMS.reduce((sum, d) => sum + v[d] * v[d], 0);
  }

  // Return the element of arr that maximises scoreFn(element). Ties go to first.
  function maxBy(arr, scoreFn) {
    let best = arr[0], bestScore = scoreFn(arr[0]);
    for (let i = 1; i < arr.length; i++) {
      const s = scoreFn(arr[i]);
      if (s > bestScore) { best = arr[i]; bestScore = s; }
    }
    return best;
  }

  // ── Cluster Helpers ──────────────────────────────────────────────────────────

  // Average centered flavor vector across all beers in a cluster.
  // Returns an 8-dim object on the -4.5 to +4.5 scale.
  function clusterAvgCentered(clusterId) {
    const beers = ALCOHOLIC_BEERS.filter(b => b.clusterId === clusterId);
    if (beers.length === 0) return null;
    const avg = {};
    DIMS.forEach(d => {
      avg[d] = beers.reduce((s, b) => s + b.ratings[d], 0) / beers.length - CENTER;
    });
    return avg;
  }

  // Set of cluster IDs for which at least one answer exists in state.answers.
  function answeredClusterIds(answers) {
    const ids = new Set();
    answers.forEach(a => {
      const beer = ALCOHOLIC_BEERS.find(b => b.id === a.beerId);
      if (beer && beer.clusterId) ids.add(beer.clusterId);
    });
    return ids;
  }

  // The most flavor-distinctive beer in a cluster — highest sum(|rating - CENTER|).
  // Used as the representative shown on the quiz card.
  function mostDistinctiveBeer(clusterId) {
    const beers = ALCOHOLIC_BEERS.filter(b => b.clusterId === clusterId);
    if (beers.length === 0) return null;
    return maxBy(beers, b =>
      DIMS.reduce((s, d) => s + Math.abs(b.ratings[d] - CENTER), 0)
    );
  }

  // ── Taste Profile Builder ────────────────────────────────────────────────────
  //
  // The taste profile is an 8-dimensional vector representing the user's
  // accumulated flavor preferences. It is built from every non-null answer:
  //
  //   profile[dim] = Σ( value × centered_rating[dim] ) / Σ( |value| )
  //
  // Because value is signed:
  //   • Positive value (Love / Like) on a hoppy beer  → profile hoppiness rises
  //   • Negative value (Meh / Dislike) on a hoppy beer → profile hoppiness falls
  //
  // The denominator (total |value| weight) keeps the profile in a stable
  // range even as more answers accumulate.
  //
  // Skip (null) answers are excluded entirely — they carry no information.
  // Returns null when there are no non-null answers, or when the total weight
  // is zero (impossible with the current scale, but guarded for safety).

  function buildTasteProfile(answers) {
    const rated = answers.filter(a => a.value !== null);
    if (rated.length === 0) return null;

    const profile = {};
    DIMS.forEach(d => { profile[d] = 0; });
    let totalWeight = 0;

    rated.forEach(({ beerId, value }) => {
      const beer = ALCOHOLIC_BEERS.find(b => b.id === beerId);
      if (!beer) return;
      totalWeight += Math.abs(value);
      // Use the cluster-average centered vector so the answer represents the
      // whole cluster, not just the single representative beer shown on screen.
      const cv = (beer.clusterId && clusterAvgCentered(beer.clusterId))
        || centerRatings(beer.ratings);
      DIMS.forEach(d => { profile[d] += value * cv[d]; });
    });

    if (totalWeight === 0) return null;

    DIMS.forEach(d => { profile[d] /= totalWeight; });
    return profile;
  }

  // ── Confidence Score ─────────────────────────────────────────────────────────
  //
  // Measures how clearly defined the taste profile is, on a 0–1 scale.
  // A high score means the user has expressed strong, consistent opinions
  // that point the profile in a clear direction. A low score means mostly
  // mixed or meh answers with no dominant direction.
  //
  // Calculation: normalised Euclidean magnitude of the profile vector.
  //   Max possible magnitude = sqrt(8 dims) × 4.5 (max centered value) ≈ 12.73
  //
  // In practice, 10 answers with a mix of likes and dislikes typically yields
  // a confidence of 0.25–0.60. An all-meh voter stays near 0.

  const MAX_PROFILE_MAG = Math.sqrt(DIMS.length) * 4.5; // ≈ 12.73

  function calculateConfidence(profile) {
    if (!profile) return 0;
    return Math.min(1, Math.sqrt(magSq(profile)) / MAX_PROFILE_MAG);
  }

  // ── Information-Gain Question Selector ──────────────────────────────────────
  //
  // Picks the next alcoholic beer to ask about. The goal is to learn as much
  // as possible about the user's taste profile with each question.
  //
  // RULE 1 — First question: always from POPULAR_IDS.
  //   The user must have tried it for their answer to be useful, so we start
  //   with the most recognisable beers. Among popular candidates, we still
  //   pick the one with the highest flavor distinctiveness so the first answer
  //   gives us the most signal.
  //
  // RULE 2 — Skip fallback: after SKIP_FALLBACK_THRESHOLD consecutive skips,
  //   restrict the candidate pool to POPULAR_IDS so we regain traction.
  //
  // RULE 3 — Information gain via orthogonality:
  //   Once we have a profile direction, pick the candidate whose flavor vector
  //   is most ORTHOGONAL to it. This fills in dimensions we haven't learned
  //   about yet, rather than asking redundant questions.
  //   Score = orthogonal_component + 0.15 × overall_distinctiveness
  //
  // RULE 4 — Distinctiveness fallback (no profile yet):
  //   Pick the beer with the largest total deviation from average across all
  //   8 dimensions. This separates users most efficiently on the first answer.

  function getNextBeer(state) {
    const answered = answeredClusterIds(state.answers);
    let candidateClusters = BEER_CLUSTERS.filter(c => !answered.has(c.id));
    if (candidateClusters.length === 0) return null;

    // ── Tier gating based on how many answers have been given ────────────────
    // state.answers.length counts all responses (including skips) so it reflects
    // which "question slot" we are filling next (0-indexed).
    const questionIndex = state.answers.length;
    let tierPool;
    if (questionIndex < 2) {
      // Questions 1–2: Tier 1 only
      const t1 = candidateClusters.filter(c => c.popularityTier === 1);
      tierPool = t1.length > 0 ? t1 : candidateClusters;
    } else if (questionIndex < 4) {
      // Questions 3–4: Tier 1 and 2
      const t12 = candidateClusters.filter(c => c.popularityTier <= 2);
      tierPool = t12.length > 0 ? t12 : candidateClusters;
    } else {
      // Question 5+: all tiers
      tierPool = candidateClusters;
    }

    // ── Skip fallback → restrict to Tier 1 ───────────────────────────────────
    if (state.consecutiveSkips >= SKIP_FALLBACK_THRESHOLD) {
      const t1 = tierPool.filter(c => c.popularityTier === 1);
      if (t1.length > 0) tierPool = t1;
    }

    // ── Information-gain selection over the tier pool ─────────────────────────
    const profile = buildTasteProfile(state.answers);

    let bestCluster;
    if (!profile) {
      // No profile direction yet → pick cluster with highest avg distinctiveness
      bestCluster = maxBy(tierPool, c => {
        const cv = clusterAvgCentered(c.id);
        return cv ? DIMS.reduce((s, d) => s + Math.abs(cv[d]), 0) : 0;
      });
    } else {
      const profileMagSq = magSq(profile);
      bestCluster = maxBy(tierPool, c => {
        const cv = clusterAvgCentered(c.id);
        if (!cv) return 0;
        const clusterMagSq = magSq(cv);

        if (profileMagSq < 0.0001) return Math.sqrt(clusterMagSq);

        // Orthogonality score: prefer clusters that cover unexplored flavor space.
        const proj = dot(cv, profile) / Math.sqrt(profileMagSq);
        const orthogonalSq = Math.max(0, clusterMagSq - proj * proj);
        return Math.sqrt(orthogonalSq) + 0.15 * Math.sqrt(clusterMagSq);
      });
    }

    // Within the chosen cluster, show the most flavor-distinctive beer
    return mostDistinctiveBeer(bestCluster.id);
  }

  // ── Cosine Similarity Matcher ────────────────────────────────────────────────
  //
  // Scores all 100 NA beers against the taste profile using cosine similarity.
  //
  // Cosine similarity measures the angle between two vectors:
  //   1.0  → perfect alignment (NA beer matches the profile exactly)
  //   0.0  → perpendicular (no relationship)
  //  -1.0  → opposite (NA beer is everything the user dislikes)
  //
  // We compare the profile vector against each NA beer's CENTERED rating vector.
  // Centering is critical: it means a flat, average beer (all 5.5s, all zeros
  // centered) scores 0 against any profile, rather than falsely matching.
  //
  // Tiebreaker: if two beers score within 0.01 of each other, prefer the one
  // with higher flavor variance — i.e., the more distinctive, characterful beer.
  //
  // Fallback: if no profile exists (all skips), return Athletic Run Wild IPA —
  // the most broadly loved NA beer in the database.
  //
  // Returns an array of { beer, score, explanation } sorted by score descending.

  function getTopMatches(state, n) {
    n = n || 3;
    const profile = buildTasteProfile(state.answers);

    // All-skip fallback
    if (!profile) {
      const fallback = NA_BEERS.find(b => b.id === 'athletic-run-wild');
      return [{
        beer: fallback,
        score: null,
        explanation: "Since we don't have much to go on yet, here's the most broadly loved NA IPA — a great starting point for anyone."
      }];
    }

    const profileMag = Math.sqrt(magSq(profile));

    // Score every NA beer by cosine similarity to the taste profile. We also
    // cache each beer's centered vector + magnitude so the diversity pass below
    // can compare beers to one another without recomputing.
    const scored = NA_BEERS.map(beer => {
      const cv = centerRatings(beer.ratings);
      const beerMag = Math.sqrt(magSq(cv));
      const similarity = (profileMag < 0.0001 || beerMag < 0.0001)
        ? 0
        : dot(profile, cv) / (profileMag * beerMag);
      return { beer, score: similarity, cv, beerMag };
    });

    // Sort by relevance (cosine to the profile), descending.
    scored.sort((a, b) => b.score - a.score);

    // ── Pick #1: the single best match (with variance tiebreaker) ────────────
    // If several beers score within 0.01 of the top, prefer the most
    // distinctive (highest flavor variance) — the more characterful beer.
    // #1 is always the strongest cosine match, so getTopMatches(state, 1)
    // (used by the live "% match" display) behaves exactly as before.
    const topScore = scored[0].score;
    const flavorVariance = m =>
      DIMS.reduce((s, d) => s + (m.beer.ratings[d] - CENTER) ** 2, 0);

    const tiedAtTop = scored.filter(m => topScore - m.score < 0.01);
    if (tiedAtTop.length > 1) {
      tiedAtTop.sort((a, b) => flavorVariance(b) - flavorVariance(a));
      const winner = tiedAtTop[0];
      scored.splice(scored.indexOf(winner), 1);
      scored.unshift(winner);
    }

    const picked = [scored[0]];

    // Short-circuit when only one match is requested (live % match display):
    // keep that path identical to the pure best-match behavior.
    if (n <= 1) {
      return picked.slice(0, n).map(m => ({
        beer: m.beer,
        score: m.score,
        explanation: generateExplanation(profile, m.beer)
      }));
    }

    // ── Picks #2..#n: relevance-with-diversity (Maximal Marginal Relevance) ───
    // Naive "top N by cosine" tends to surface near-identical beers (the same
    // style clustered together), so the 3 recommendations feel interchangeable.
    // Instead we run MMR over a pool of the strongest matches. Each further pick
    // maximizes:
    //     MMR = LAMBDA * relevance − (1 − LAMBDA) * maxSimilarityToAlreadyPicked
    // where relevance = cosine to the profile and beer-to-beer similarity =
    // cosine over centered rating vectors. Restricting the candidate pool to the
    // strongest matches keeps every pick a genuinely good match, while the
    // diversity penalty pushes #2 and #3 to span more flavor variety — so the
    // user sees three solid but distinct options they can choose between.
    const POOL_SIZE = Math.min(15, scored.length); // strongest matches only
    const LAMBDA    = 0.6;                          // relevance vs. diversity
    const pool = scored.slice(0, POOL_SIZE).filter(m => m !== picked[0]);

    const beerSimilarity = (a, b) =>
      (a.beerMag < 0.0001 || b.beerMag < 0.0001)
        ? 0
        : dot(a.cv, b.cv) / (a.beerMag * b.beerMag);

    while (picked.length < n && pool.length > 0) {
      let best = null, bestMmr = -Infinity;
      for (const cand of pool) {
        const maxSim = Math.max(...picked.map(p => beerSimilarity(cand, p)));
        const mmr = LAMBDA * cand.score - (1 - LAMBDA) * maxSim;
        if (mmr > bestMmr) { bestMmr = mmr; best = cand; }
      }
      picked.push(best);
      pool.splice(pool.indexOf(best), 1);
    }

    // Safety net: if the pool ran dry before reaching n (tiny database), backfill
    // from the remaining sorted matches so we still return n beers.
    if (picked.length < n) {
      for (const m of scored) {
        if (picked.length >= n) break;
        if (picked.indexOf(m) === -1) picked.push(m);
      }
    }

    return picked.slice(0, n).map(m => ({
      beer: m.beer,
      score: m.score,
      explanation: generateExplanation(profile, m.beer)
    }));
  }

  // ── Explanation Generator ────────────────────────────────────────────────────
  //
  // Produces a plain-English sentence explaining why this NA beer was matched,
  // based on the 2–3 strongest positive and negative signals in the profile.

  function generateExplanation(profile, beer) {
    const labels = {
      hoppiness:   'hoppy',
      bitterness:  'bitter',
      sweetness:   'sweet',
      maltiness:   'malty',
      body:        'full-bodied',
      carbonation: 'highly carbonated',
      roastiness:  'roasty and coffee-like',
      fruitiness:  'fruity'
    };

    const sorted    = [...DIMS].sort((a, b) => profile[b] - profile[a]);
    const likes     = sorted.filter(d => profile[d] >  0.6).slice(0, 3);
    const dislikes  = sorted.filter(d => profile[d] < -0.6).reverse().slice(0, 2);

    let sentence = likes.length > 0
      ? `You gravitate toward ${likes.map(d => labels[d]).join(', ')} beers`
      : 'You seem to prefer balanced, approachable beers';

    if (dislikes.length > 0) {
      sentence += ` and prefer to avoid ${dislikes.map(d => labels[d]).join(' or ')} ones`;
    }

    sentence += ` — ${beer.name} by ${beer.brand} delivers exactly that.`;
    return sentence;
  }

  // ── Quiz State Machine ───────────────────────────────────────────────────────

  // Create a fresh quiz state.
  function createState() {
    return {
      answers:          [],  // [{ beerId, value }]  value: 1.0/0.33/-0.33/-1.0 or null (skip)
      history:          [],  // stack of answer-array snapshots for the back button
      consecutiveSkips: 0,   // streak of consecutive null answers
      totalSkips:       0,   // all-time null answers
      questionCount:    0    // non-null answers only (the number that matters for recommendation)
    };
  }

  // Record the user's answer and advance the quiz.
  //
  // value must be one of RATINGS.LOVE / LIKE / MEH / DISLIKE (numbers)
  // or null (RATINGS.SKIP) for "haven't tried it / don't remember."
  //
  // Key asymmetry vs old design:
  //   • null  → skipped: does NOT increment questionCount, DOES increment skips
  //   • number → rated: ALWAYS increments questionCount (even Meh = -0.33),
  //              resets consecutiveSkips streak

  function recordAnswer(state, beerId, value) {
    // Snapshot current answers so undo can restore this exact state
    state.history.push(JSON.parse(JSON.stringify(state.answers)));

    state.answers.push({ beerId, value });

    if (value === null) {
      // Skip: track for fallback logic, but don't count as a real question
      state.consecutiveSkips++;
      state.totalSkips++;
    } else {
      // Real answer (Love / Like / Meh / Dislike): counts toward the quiz total
      state.consecutiveSkips = 0;
      state.questionCount++;
    }
  }

  // Undo the most recent answer (null or rated) and restore previous counters.
  function undoLastAnswer(state) {
    if (state.history.length === 0) return;

    const prevAnswers = state.history.pop();

    // Recompute all counters from the restored answer list
    state.questionCount    = prevAnswers.filter(a => a.value !== null).length;
    state.totalSkips       = prevAnswers.filter(a => a.value === null).length;
    state.consecutiveSkips = 0;
    for (let i = prevAnswers.length - 1; i >= 0; i--) {
      if (prevAnswers[i].value === null) state.consecutiveSkips++;
      else break;
    }

    state.answers = prevAnswers;
  }

  // Returns true once the user has given 5 non-null answers.
  // Skips (null) never count, so a user who skips everything keeps seeing
  // questions until they rate at least 5 beers.

  function isReadyToRecommend(state) {
    return state.questionCount >= MAX_ANSWERS;
  }

  // Convenience wrapper so the UI can display a progress/confidence indicator.
  function getConfidence(state) {
    return calculateConfidence(buildTasteProfile(state.answers));
  }

  // ── Test Scenarios ───────────────────────────────────────────────────────────
  //
  // Call testAlgorithm() in the browser console to run five representative
  // user journeys and verify the algorithm's recommendations.
  //
  // Rating shorthand used in scenarios below:
  //   L  = RATINGS.LOVE    ( 1.0)
  //   l  = RATINGS.LIKE    ( 0.33)
  //   m  = RATINGS.MEH     (-0.33)
  //   D  = RATINGS.DISLIKE (-1.0)
  //   SK = RATINGS.SKIP    (null)

  function runScenario(name, simulatedAnswers) {
    const L  = RATINGS.LOVE;
    const l  = RATINGS.LIKE;    // eslint-disable-line no-unused-vars
    const m  = RATINGS.MEH;     // eslint-disable-line no-unused-vars
    const D  = RATINGS.DISLIKE;
    const SK = RATINGS.SKIP;

    console.log('\n' + '═'.repeat(62));
    console.log('SCENARIO: ' + name);
    console.log('═'.repeat(62));

    const state = createState();
    let questionNum = 0; // non-null answer counter for display

    simulatedAnswers.forEach(({ beerId, value }) => {
      const suggested = getNextBeer(state);
      const isSkip = (value === null);
      if (!isSkip) questionNum++;

      const valueLabel = value === null
        ? 'Skip'
        : { [L]: 'Love', [l]: 'Like', [m]: 'Meh', [D]: 'Dislike' }[value] || value;

      const match  = suggested && suggested.id === beerId ? '✓ algo' : '       ';
      const qLabel = isSkip ? `  (skip)      ` : `Q${String(questionNum).padStart(2)}          `;
      const beerObj = ALCOHOLIC_BEERS.find(b => b.id === beerId);
      const beerName = beerObj ? beerObj.name : beerId;

      console.log(
        `${qLabel} algo→ ${(suggested ? suggested.name : 'none').padEnd(28)} ` +
        `answered: ${beerName.padEnd(28)} [${valueLabel}] ${match}`
      );

      recordAnswer(state, beerId, value);
    });

    // ── Profile summary ──────────────────────────────────────────────────────
    const profile    = buildTasteProfile(state.answers);
    const confidence = calculateConfidence(profile);
    const ready      = isReadyToRecommend(state);

    console.log(`\nAnswered: ${state.questionCount} real  |  Skipped: ${state.totalSkips}  |  Confidence: ${(confidence * 100).toFixed(1)}%  |  Ready: ${ready}`);

    if (profile) {
      console.log('Taste profile:');
      DIMS.forEach(d => {
        const v   = profile[d];
        const bar = v >= 0
          ? '+' + '█'.repeat(Math.round(Math.abs(v) * 2))
          : '-' + '░'.repeat(Math.round(Math.abs(v) * 2));
        console.log(`  ${d.padEnd(13)} ${bar.padEnd(14)} ${v.toFixed(3)}`);
      });
    } else {
      console.log('Profile: none (all skips or all meh)');
    }

    // ── Matches ──────────────────────────────────────────────────────────────
    const matches = getTopMatches(state, 3);
    console.log('\nTop 3 NA matches:');
    matches.forEach((m, i) => {
      const scoreStr = m.score !== null ? m.score.toFixed(4) : 'fallback';
      console.log(`  ${i + 1}. [${scoreStr}] ${m.beer.name} — ${m.beer.brand} (${m.beer.style})`);
    });
    console.log('\n💡 ' + matches[0].beer.name + ' by ' + matches[0].beer.brand);
    console.log('   ' + matches[0].explanation);

    return matches[0];
  }

  // Main entry point — call this in the browser console after loading both scripts.
  function testAlgorithm() {
    const L  = RATINGS.LOVE;
    const l  = RATINGS.LIKE;
    const m  = RATINGS.MEH;
    const D  = RATINGS.DISLIKE;
    const SK = RATINGS.SKIP;

    console.log('\n🍺 NA Beer Finder — Algorithm Test (new 4-point scale)\n');

    // ── Scenario 1: Hoppy IPA Fanatic ────────────────────────────────────────
    // 5 non-null answers (1 skip interspersed to show it doesn't count).
    runScenario('Hoppy IPA Fanatic', [
      { beerId: 'russian-river-pliny',   value: L  },  // Love — Pliny the Elder
      { beerId: 'stone-ipa',             value: L  },  // Love — Stone IPA
      { beerId: 'pilsner-urquell',       value: SK },  // Skip — haven't tried
      { beerId: 'firestone-union-jack',  value: L  },  // Love — Union Jack IPA
      { beerId: 'guinness-draught',      value: D  },  // Dislike — Guinness
      { beerId: 'lindemans-framboise',   value: D  },  // Dislike — sweet lambic
    ]);

    // ── Scenario 2: Dark Beer Lover ──────────────────────────────────────────
    // 5 non-null answers.
    runScenario('Dark Beer Lover', [
      { beerId: 'guinness-draught',        value: L  },  // Love — Guinness
      { beerId: 'founders-imperial-stout', value: L  },  // Love — Imperial Stout
      { beerId: 'youngs-double-chocolate', value: L  },  // Love — Double Choc Stout
      { beerId: 'stone-ipa',               value: D  },  // Dislike — IPA
      { beerId: 'corona-extra',            value: D  },  // Dislike — light lager
    ]);

    // ── Scenario 3: Light Lager Drinker ─────────────────────────────────────
    // 5 non-null answers.
    runScenario('Light Lager Drinker', [
      { beerId: 'coors-light',      value: L  },  // Love — Coors Light
      { beerId: 'corona-extra',     value: L  },  // Love — Corona
      { beerId: 'budweiser',        value: l  },  // Like — Budweiser
      { beerId: 'stone-ipa',        value: D  },  // Dislike — IPA
      { beerId: 'guinness-draught', value: D  },  // Dislike — Guinness
    ]);

    // ── Scenario 4: Fruity Sour Fan ──────────────────────────────────────────
    // 5 non-null answers.
    runScenario('Fruity Sour Fan', [
      { beerId: 'lindemans-framboise',   value: L  },  // Love — Framboise
      { beerId: 'lindemans-peche',       value: L  },  // Love — Pêche
      { beerId: 'rodenbach-grand-cru',   value: l  },  // Like — Flemish Sour
      { beerId: 'dogfish-festina-peche', value: l  },  // Like — Festina Pêche
      { beerId: 'oskar-blues-ten-fidy',  value: D  },  // Dislike — Imperial Stout
    ]);

    // ── Scenario 5: All Skips — demonstrates the quiz doesn't give up ────────
    console.log('\n' + '═'.repeat(62));
    console.log('SCENARIO: All Skips — Quiz Persistence');
    console.log('═'.repeat(62));
    console.log('Demonstrating that skips never count — quiz keeps asking until 5 real answers.\n');

    const skipState = createState();

    // Feed 5 skips — still not ready
    ['budweiser','corona-extra','heineken','guinness-draught','blue-moon']
      .forEach(id => recordAnswer(skipState, id, null));
    console.log(`After 5 skips  → questionCount: ${skipState.questionCount} | isReadyToRecommend: ${isReadyToRecommend(skipState)}`);
    console.log('(Expected: 0 questions counted, NOT ready)\n');

    // Feed 4 real answers — still one short
    [
      { beerId: 'coors-light',    value: L },
      { beerId: 'miller-lite',    value: l },
      { beerId: 'stone-ipa',      value: D },
      { beerId: 'founders-imperial-stout', value: D },
    ].forEach(({ beerId, value }) => recordAnswer(skipState, beerId, value));
    console.log(`After 4 real   → questionCount: ${skipState.questionCount} | isReadyToRecommend: ${isReadyToRecommend(skipState)}`);
    console.log('(Expected: 4 questions counted, NOT ready)\n');

    // One more real answer — crosses the threshold
    recordAnswer(skipState, 'budweiser', l);
    console.log(`After 5th real → questionCount: ${skipState.questionCount} | isReadyToRecommend: ${isReadyToRecommend(skipState)}`);
    console.log('(Expected: 5 questions counted, READY)\n');

    if (isReadyToRecommend(skipState)) {
      const m0 = getTopMatches(skipState, 1)[0];
      console.log('💡 Recommendation: ' + m0.beer.name + ' by ' + m0.beer.brand);
      console.log('   ' + m0.explanation);
    }

    console.log('\n✅ All scenarios complete. The algorithm is ready.');
  }

  // ── Public API ───────────────────────────────────────────────────────────────

  const BeerAlgo = {
    RATINGS,
    createState,
    getNextBeer,
    recordAnswer,
    undoLastAnswer,
    buildTasteProfile,
    calculateConfidence,
    getConfidence,
    getTopMatches,
    generateExplanation,
    isReadyToRecommend
  };

  global.BeerAlgo       = BeerAlgo;
  global.testAlgorithm  = testAlgorithm;  // shortcut for console use
  global.RATINGS        = RATINGS;        // shortcut for console use

})(typeof window !== 'undefined' ? window : global);

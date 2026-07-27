#!/usr/bin/env node
'use strict';

/**
 * NA Beer Finder — Persona Report Generator
 *
 * Simulates 30 realistic personas through the full 25-cluster quiz and writes
 * a static HTML report to tests/persona-report.html.
 *
 * Run from the project root:
 *   node tests/persona-report.js
 */

const fs   = require('fs');
const path = require('path');

// ─── Load beers.js and algorithm.js ──────────────────────────────────────────
// beers.js uses top-level `const` declarations.  In strict-mode files, `eval`
// does not leak bindings into the outer scope — even with var.  The workaround
// is to run beers.js inside a single eval call that also appends globalThis
// assignments at the end: const declarations ARE accessible within the same
// eval block, so we can promote them to globals before exiting.
// algorithm.js already assigns to globalThis via its IIFE.
const root = path.resolve(__dirname, '..');

const beersCode = fs.readFileSync(path.join(root, 'beers.js'), 'utf8');
eval(beersCode + `
;globalThis.ALCOHOLIC_BEERS = ALCOHOLIC_BEERS;
;globalThis.NA_BEERS         = NA_BEERS;
;globalThis.BEER_CLUSTERS    = BEER_CLUSTERS;
;globalThis.BEER_DATABASE    = BEER_DATABASE;
`);

eval(fs.readFileSync(path.join(root, 'algorithm.js'), 'utf8'));

// ─── Rating helpers ───────────────────────────────────────────────────────────
const RESPONSE_VALUES = {
  love:    BeerAlgo.RATINGS.LOVE,     //  1.0
  like:    BeerAlgo.RATINGS.LIKE,     //  0.33
  meh:     BeerAlgo.RATINGS.MEH,      // -0.33
  dislike: BeerAlgo.RATINGS.DISLIKE,  // -1.0
  skip:    BeerAlgo.RATINGS.SKIP,     //  null
};

// Match % formula — same as index.html: rescales cosine (-1..1) → 50-100 %
function calcMatchPct(score) {
  return Math.round(((score + 1) / 2) * 50 + 50);
}

// Minimal HTML escaping
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── Simulate a persona through the full 25-question quiz ────────────────────
// The algorithm picks cluster order; we look up the persona's pre-set response
// for whichever cluster it surfaces. Clusters absent from the map default to skip.
function simulatePersona(clusterResponses) {
  const state = BeerAlgo.createState();
  const log   = [];

  while (true) {
    const beer = BeerAlgo.getNextBeer(state);
    if (!beer) break;

    const cluster     = BEER_CLUSTERS.find(c => c.id === beer.clusterId);
    const responseKey = clusterResponses[beer.clusterId] || 'skip';
    const value       = RESPONSE_VALUES[responseKey];

    // Representative beer names shown in the quiz question (up to 3)
    const repNames = (cluster ? cluster.representativeIds : [beer.id])
      .slice(0, 3)
      .map(id => {
        const b = ALCOHOLIC_BEERS.find(x => x.id === id);
        return b ? b.name : id;
      })
      .filter(Boolean);

    log.push({
      qNum:        log.length + 1,
      clusterName: cluster ? cluster.name : beer.clusterId,
      repNames,
      responseKey,
    });

    BeerAlgo.recordAnswer(state, beer.id, value);
  }

  const topMatches = BeerAlgo.getTopMatches(state, 3);
  return { log, topMatches };
}

// ─── 30 Personas ─────────────────────────────────────────────────────────────
// clusterResponses covers all 25 cluster IDs.
// Missing keys default to 'skip' in the simulation.
const PERSONAS = [

  // ═══════════════════════════════════════════════════════════════════════════
  // LIGHT LAGER LOYALISTS (7 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 1,
    label: 'Retired Postal Worker, Ohio, 58',
    group: 'Light Lager Loyalists',
    description: '58-year-old retired postal worker from Ohio. Drinks Bud Light at home most nights. Has had Guinness a few times, thought it was too heavy. Never really explored craft beer.',
    clusterResponses: {
      'american-macro-lagers':   'love',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'dislike',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'dislike',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 2,
    label: 'Construction Foreman, Texas, 52',
    group: 'Light Lager Loyalists',
    description: '52-year-old construction foreman from Texas. Coors Light guy his whole life. Had a Corona once at a Mexican restaurant, thought it was fine. Tried a Heineken at a work event, didn\'t love it.',
    clusterResponses: {
      'american-macro-lagers':   'love',
      'mexican-lagers':          'like',
      'european-lagers':         'dislike',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 3,
    label: 'Stay-at-Home Mom, Midwest, 45',
    group: 'Light Lager Loyalists',
    description: '45-year-old stay-at-home mom from the Midwest. Drinks Miller Lite socially, maybe 2-3 times a week. Has had Blue Moon at a restaurant and liked it. Tried a sip of her husband\'s IPA once and hated it.',
    clusterResponses: {
      'american-macro-lagers':   'love',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'like',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'dislike',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'dislike',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 4,
    label: 'Retired Teacher, Pennsylvania, 61',
    group: 'Light Lager Loyalists',
    description: '61-year-old retired teacher from Pennsylvania. Yuengling Lager loyalist — it\'s all she drinks. Had Dos Equis at a Mexican restaurant, thought it was okay. Tried Guinness once, too bitter.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'love',
      'guinness-style-stouts':   'dislike',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 5,
    label: 'Truck Driver, Tennessee, 49',
    group: 'Light Lager Loyalists',
    description: '49-year-old truck driver from Tennessee. Busch Light or Bud Light depending on what\'s on sale. Has had Corona at cookouts. Never tried anything craft.',
    clusterResponses: {
      'american-macro-lagers':   'love',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'skip',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 6,
    label: 'Accountant, New Jersey, 55',
    group: 'Light Lager Loyalists',
    description: '55-year-old accountant from New Jersey. Mostly drinks wine but has a Bud Light or two at parties. Tried a Blue Moon once, thought it was too sweet. Had a Heineken in Europe, liked it fine.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'meh',
      'european-lagers':         'like',
      'wheat-wit-beers':         'dislike',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'meh',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 7,
    label: 'Nurse, Georgia, 47',
    group: 'Light Lager Loyalists',
    description: '47-year-old nurse from Georgia. Drinks whatever light beer is available. Has tried Miller Lite, Coors Light, Bud Light — all fine to her. Had a wheat beer once that was too fruity.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'like',
      'wheat-wit-beers':         'dislike',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'dislike',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // GUINNESS AND DARK BEER REGULARS (5 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 8,
    label: 'Irish-American, Boston, 54',
    group: 'Guinness & Dark Beer Regulars',
    description: '54-year-old Irish-American from Boston who drinks Guinness at his local pub every Friday. Has had a Harp Lager, thought it was too light. Tried a Blue Moon once, didn\'t care for it.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'skip',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'dislike',
      'approachable-craft':      'skip',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'love',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'like',
      'american-porters':        'like',
      'english-craft-ales':      'like',
      'imperial-stouts':         'like',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 9,
    label: 'History Professor, 50',
    group: 'Guinness & Dark Beer Regulars',
    description: '50-year-old history professor who discovered Guinness in Ireland 20 years ago and never looked back. Has tried Samuel Smith\'s Oatmeal Stout and loved it. Tried an IPA once — too hoppy.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'skip',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'skip',
      'classic-american-ipas':   'dislike',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'love',
      'piney-west-coast-ipas':   'dislike',
      'citrusy-west-coast-ipas': 'dislike',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'love',
      'american-porters':        'like',
      'english-craft-ales':      'like',
      'imperial-stouts':         'like',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 10,
    label: 'Bartender, 46',
    group: 'Guinness & Dark Beer Regulars',
    description: '46-year-old bartender who has tried a lot of beers. Prefers dark, roasty beers. Loves Guinness and porters. Thinks most IPAs are overrated. Has had a few lagers — fine but boring.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'meh',
      'european-lagers':         'like',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'like',
      'guinness-style-stouts':   'love',
      'piney-west-coast-ipas':   'meh',
      'citrusy-west-coast-ipas': 'meh',
      'neipa-classics':          'meh',
      'light-hazy-ipas':         'meh',
      'session-ipas':            'meh',
      'american-pale-ales':      'like',
      'craft-pilsners':          'like',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'love',
      'american-porters':        'love',
      'english-craft-ales':      'like',
      'imperial-stouts':         'like',
      'light-belgian-ales':      'like',
      'belgian-strong-ales':     'like',
      'fruited-sours':           'meh',
      'complex-sours':           'like',
    },
  },

  {
    id: 11,
    label: 'Retired Firefighter, Chicago, 63',
    group: 'Guinness & Dark Beer Regulars',
    description: '63-year-old retired firefighter from Chicago. Drinks Old Style at home but always orders Guinness at a bar. Has had Killian\'s Irish Red, liked it. Never tried craft beer.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'skip',
      'approachable-craft':      'skip',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'like',
      'guinness-style-stouts':   'love',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'like',
      'american-porters':        'like',
      'english-craft-ales':      'meh',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 12,
    label: 'Accountant, Seattle, 48',
    group: 'Guinness & Dark Beer Regulars',
    description: '48-year-old accountant from Seattle. Got into craft stouts a few years ago. Loves Left Hand Milk Stout. Has had Guinness many times. Tried a Coors Light at a game — too watery.',
    clusterResponses: {
      'american-macro-lagers':   'dislike',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'like',
      'guinness-style-stouts':   'love',
      'piney-west-coast-ipas':   'meh',
      'citrusy-west-coast-ipas': 'meh',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'like',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'love',
      'american-porters':        'love',
      'english-craft-ales':      'like',
      'imperial-stouts':         'like',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // MEXICAN LAGER CROWD (4 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 13,
    label: 'Landscaper, Arizona, 44',
    group: 'Mexican Lager Crowd',
    description: '44-year-old landscaper from Arizona. Corona or Modelo at every cookout. Has had Budweiser, it\'s fine. Tried a Dos Equis Amber once, liked it. Never tried anything craft.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'love',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 14,
    label: 'Restaurant Owner, Southern California, 51',
    group: 'Mexican Lager Crowd',
    description: '51-year-old restaurant owner from Southern California. Drinks Pacifico and Corona regularly. Has had Stella Artois at a wine bar, liked it. Tried a Blue Moon, thought it was weird.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'love',
      'european-lagers':         'like',
      'wheat-wit-beers':         'dislike',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'meh',
      'craft-pilsners':          'like',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'meh',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'meh',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 15,
    label: 'Elementary School Teacher, Florida, 42',
    group: 'Mexican Lager Crowd',
    description: '42-year-old elementary school teacher from Florida. Drinks Modelo at social events. Has had Coors Light — too watery. Tried a Heineken once, thought it was fine.',
    clusterResponses: {
      'american-macro-lagers':   'dislike',
      'mexican-lagers':          'love',
      'european-lagers':         'like',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 16,
    label: 'Retired Military, San Antonio, 57',
    group: 'Mexican Lager Crowd',
    description: '57-year-old retired military from San Antonio. Drinks Corona and Budweiser. Has had Dos Equis. Tried a pale ale once at a brewery, didn\'t finish it — too bitter.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'love',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'dislike',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // WHATEVER IS ON TAP / IN THE FRIDGE (4 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 17,
    label: 'Project Manager, 43',
    group: 'Whatever Is on Tap / In the Fridge',
    description: '43-year-old project manager who drinks socially, 1-2 times a week. Has whatever is at the bar. Has had Bud Light, Coors, Heineken, Blue Moon — all fine, no strong preferences. Tried a friend\'s IPA once, thought it was interesting but not for him.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'like',
      'wheat-wit-beers':         'like',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'dislike',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'meh',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 18,
    label: 'Real Estate Agent, 56',
    group: 'Whatever Is on Tap / In the Fridge',
    description: '56-year-old real estate agent. Drinks at client dinners and social events. Usually orders whatever\'s on draft. Has had lagers, wheat beers, the occasional amber. No beer she actively dislikes except very bitter ones.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'like',
      'wheat-wit-beers':         'like',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'like',
      'guinness-style-stouts':   'meh',
      'piney-west-coast-ipas':   'dislike',
      'citrusy-west-coast-ipas': 'dislike',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'meh',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'meh',
      'american-porters':        'meh',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 19,
    label: 'Stay-at-Home Dad, 39',
    group: 'Whatever Is on Tap / In the Fridge',
    description: '39-year-old stay-at-home dad who drinks casually on weekends. Has Bud Light in the fridge. At restaurants orders whatever\'s local. Has had a few craft beers — some good, some not.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'meh',
      'session-ipas':            'skip',
      'american-pale-ales':      'meh',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 20,
    label: 'Retired Engineer, 65',
    group: 'Whatever Is on Tap / In the Fridge',
    description: '65-year-old retired engineer. Used to drink more, now has a beer or two a week. Has had everything over the years — lagers, stouts, wheats. Doesn\'t hate anything but doesn\'t have strong preferences anymore.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'like',
      'wheat-wit-beers':         'like',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'like',
      'guinness-style-stouts':   'meh',
      'piney-west-coast-ipas':   'meh',
      'citrusy-west-coast-ipas': 'meh',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'meh',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'like',
      'bavarian-hefeweizens':    'like',
      'creamy-dark-stouts':      'meh',
      'american-porters':        'meh',
      'english-craft-ales':      'meh',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // WINE / SPIRITS DRINKERS WHO OCCASIONALLY HAVE BEER (3 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 21,
    label: 'Marketing Executive, 48',
    group: 'Wine/Spirits Drinkers Who Occasionally Have Beer',
    description: '48-year-old marketing executive who mainly drinks wine. Has a beer occasionally at sporting events. Has had Bud Light and Corona — both fine. Tried a Guinness once and liked the creaminess. Has never had a craft beer.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'skip',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'like',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 22,
    label: 'Lawyer, 53',
    group: 'Wine/Spirits Drinkers Who Occasionally Have Beer',
    description: '53-year-old lawyer who drinks whiskey primarily. Occasionally has a beer at a bar when someone orders a round. Has had Heineken, Stella, Modelo. Tried a wheat beer once, thought it was okay. Thinks most IPAs smell weird.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'like',
      'european-lagers':         'like',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'dislike',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'dislike',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 23,
    label: 'Retired Nurse, 60',
    group: 'Wine/Spirits Drinkers Who Occasionally Have Beer',
    description: '60-year-old retired nurse who drinks rosé in the summer and red wine in the winter. Has a beer at backyard barbecues. Usually grabs a Coors Light or Corona. Has had Blue Moon and liked it.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'like',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // CRAFT IPA DRINKERS CUTTING BACK (3 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 24,
    label: 'Software Engineer, 41',
    group: 'Craft IPA Drinkers Cutting Back',
    description: '41-year-old software engineer who got into craft beer in his 30s. Loves Stone IPA and Lagunitas. Has had Guinness — too roasty for him. Drinks lagers if nothing else is available but doesn\'t love them.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'like',
      'classic-american-ipas':   'love',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'dislike',
      'piney-west-coast-ipas':   'love',
      'citrusy-west-coast-ipas': 'like',
      'neipa-classics':          'like',
      'light-hazy-ipas':         'like',
      'session-ipas':            'like',
      'american-pale-ales':      'love',
      'craft-pilsners':          'like',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'dislike',
      'american-porters':        'dislike',
      'english-craft-ales':      'meh',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 25,
    label: 'Graphic Designer, 37',
    group: 'Craft IPA Drinkers Cutting Back',
    description: '37-year-old graphic designer who discovered IPAs at a brewery 5 years ago. Loves hoppy, bitter beers. Has had Blue Moon — too sweet. Has had Coors Light — way too watery. Skips most non-IPA styles.',
    clusterResponses: {
      'american-macro-lagers':   'dislike',
      'mexican-lagers':          'skip',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'dislike',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'love',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'love',
      'citrusy-west-coast-ipas': 'love',
      'neipa-classics':          'love',
      'light-hazy-ipas':         'like',
      'session-ipas':            'like',
      'american-pale-ales':      'like',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'dislike',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 26,
    label: 'Chef, 44',
    group: 'Craft IPA Drinkers Cutting Back',
    description: '44-year-old chef who appreciates complex flavors. Loves West Coast IPAs and the occasional stout. Has had Mexican lagers — fine but boring. Has tried sours — interesting but not his thing.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'meh',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'love',
      'amber-malt-lagers':       'meh',
      'guinness-style-stouts':   'like',
      'piney-west-coast-ipas':   'love',
      'citrusy-west-coast-ipas': 'love',
      'neipa-classics':          'like',
      'light-hazy-ipas':         'like',
      'session-ipas':            'like',
      'american-pale-ales':      'like',
      'craft-pilsners':          'like',
      'dark-amber-lagers':       'meh',
      'bavarian-hefeweizens':    'meh',
      'creamy-dark-stouts':      'like',
      'american-porters':        'like',
      'english-craft-ales':      'like',
      'imperial-stouts':         'like',
      'light-belgian-ales':      'like',
      'belgian-strong-ales':     'like',
      'fruited-sours':           'meh',
      'complex-sours':           'meh',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // WHEAT AND BLUE MOON CASUAL DRINKERS (2 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 27,
    label: 'Teacher, 46',
    group: 'Wheat & Blue Moon Casual Drinkers',
    description: '46-year-old teacher who always orders Blue Moon with an orange. Has had Coors Light at parties — too bland. Tried a Guinness once — too dark and heavy. Had a Heineken — fine.',
    clusterResponses: {
      'american-macro-lagers':   'dislike',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'love',
      'approachable-craft':      'like',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'dislike',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'meh',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'like',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 28,
    label: 'Yoga Instructor, 38',
    group: 'Wheat & Blue Moon Casual Drinkers',
    description: '38-year-old yoga instructor who drinks casually. Likes Blue Moon and Shock Top. Has had lagers — okay. Tried a pale ale once, liked it. Had a Guinness, didn\'t like the bitterness.',
    clusterResponses: {
      'american-macro-lagers':   'meh',
      'mexican-lagers':          'meh',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'love',
      'approachable-craft':      'like',
      'classic-american-ipas':   'meh',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'dislike',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'like',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'like',
      'creamy-dark-stouts':      'dislike',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // LIMITED BEER EXPERIENCE (2 personas)
  // ═══════════════════════════════════════════════════════════════════════════
  {
    id: 29,
    label: 'Cocktail Drinker, 35',
    group: 'Limited Beer Experience',
    description: '35-year-old who mostly drinks cocktails. Has had Bud Light at parties — it\'s fine. Tried a Heineken once, thought it tasted weird. Skips most things because they haven\'t tried them.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'meh',
      'european-lagers':         'dislike',
      'wheat-wit-beers':         'skip',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

  {
    id: 30,
    label: 'Rare Drinker, 52',
    group: 'Limited Beer Experience',
    description: '52-year-old who rarely drinks. Occasionally has a Corona at a party. Has had Coors Light — fine. Skips almost everything else because they genuinely haven\'t tried it.',
    clusterResponses: {
      'american-macro-lagers':   'like',
      'mexican-lagers':          'like',
      'european-lagers':         'meh',
      'wheat-wit-beers':         'skip',
      'approachable-craft':      'meh',
      'classic-american-ipas':   'skip',
      'amber-malt-lagers':       'skip',
      'guinness-style-stouts':   'skip',
      'piney-west-coast-ipas':   'skip',
      'citrusy-west-coast-ipas': 'skip',
      'neipa-classics':          'skip',
      'light-hazy-ipas':         'skip',
      'session-ipas':            'skip',
      'american-pale-ales':      'skip',
      'craft-pilsners':          'skip',
      'dark-amber-lagers':       'skip',
      'bavarian-hefeweizens':    'skip',
      'creamy-dark-stouts':      'skip',
      'american-porters':        'skip',
      'english-craft-ales':      'skip',
      'imperial-stouts':         'skip',
      'light-belgian-ales':      'skip',
      'belgian-strong-ales':     'skip',
      'fruited-sours':           'skip',
      'complex-sours':           'skip',
    },
  },

]; // end PERSONAS

// ─── Build HTML for a single persona section ─────────────────────────────────
function renderPersonaSection(persona, result) {
  const { log, topMatches } = result;

  // Quiz log table rows
  const rows = log.map(entry => {
    const cls = `r-${entry.responseKey}`;
    const label = entry.responseKey.charAt(0).toUpperCase() + entry.responseKey.slice(1);
    return `
        <tr>
          <td>${entry.qNum}</td>
          <td>${esc(entry.clusterName)}</td>
          <td>${esc(entry.repNames.join(', '))}</td>
          <td class="${cls}">${label}</td>
        </tr>`;
  }).join('');

  // Recommendation rows
  const recItems = topMatches.map((m, i) => {
    const pct = calcMatchPct(m.score);
    return `
      <div class="rec">
        <span class="rec-num">#${i + 1}</span>
        <strong>${esc(m.beer.name)}</strong>
        <span class="rec-detail"> — ${esc(m.beer.brand)}, ${esc(m.beer.style)}</span>
        — <span class="rec-pct">${pct}% Match</span>
      </div>`;
  }).join('');

  // Count non-skip answers for the summary line
  const answered = log.filter(e => e.responseKey !== 'skip').length;
  const skipped  = log.filter(e => e.responseKey === 'skip').length;

  return `
<hr>
<div class="persona">
  <div class="persona-group">${esc(persona.group)}</div>
  <div class="persona-header">Persona ${persona.id} — ${esc(persona.label)}</div>
  <p class="persona-desc">${esc(persona.description)}</p>
  <p class="persona-stats">${answered} rated &nbsp;·&nbsp; ${skipped} skipped &nbsp;·&nbsp; 25 clusters total</p>

  <div class="recs-heading">Top 3 Recommendations</div>
  <div class="recs">${recItems}
  </div>

  <table>
    <thead>
      <tr>
        <th style="width:32px">#</th>
        <th style="width:200px">Cluster Shown</th>
        <th>Beers in Question</th>
        <th style="width:72px">Response</th>
      </tr>
    </thead>
    <tbody>${rows}
    </tbody>
  </table>
</div>`;
}

// ─── Generate the full HTML report ───────────────────────────────────────────
function generateReport() {
  const now  = new Date();
  const date = now.toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
  const time = now.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit'
  });

  const sections = PERSONAS.map(persona => {
    const result = simulatePersona(persona.clusterResponses);
    return renderPersonaSection(persona, result);
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>NA Beer Finder — Algorithm Persona Report</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 14px;
      line-height: 1.55;
      color: #111;
      background: #fff;
      max-width: 980px;
      margin: 0 auto;
      padding: 36px 28px 60px;
    }

    h1 {
      font-size: 22px;
      border-bottom: 2px solid #111;
      padding-bottom: 8px;
      margin-bottom: 4px;
    }

    .report-meta {
      font-size: 12px;
      color: #666;
      margin-bottom: 10px;
      font-family: Arial, sans-serif;
    }

    .legend {
      font-size: 12px;
      font-family: Arial, sans-serif;
      color: #555;
      margin-bottom: 4px;
    }

    .legend span { margin-right: 14px; }

    hr {
      border: none;
      border-top: 1px solid #bbb;
      margin: 36px 0 28px;
    }

    .persona { }

    .persona-group {
      font-size: 11px;
      font-family: Arial, sans-serif;
      font-weight: bold;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.07em;
      margin-bottom: 4px;
    }

    .persona-header {
      font-size: 17px;
      font-weight: bold;
      margin-bottom: 5px;
    }

    .persona-desc {
      font-style: italic;
      color: #444;
      margin-bottom: 8px;
      font-size: 13px;
    }

    .persona-stats {
      font-size: 12px;
      font-family: Arial, sans-serif;
      color: #777;
      margin-bottom: 12px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 16px;
      font-size: 13px;
    }

    th {
      background: #ececec;
      text-align: left;
      padding: 6px 10px;
      border: 1px solid #ccc;
      font-family: Arial, sans-serif;
      font-size: 11px;
      font-weight: bold;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }

    td {
      padding: 5px 10px;
      border: 1px solid #ddd;
      vertical-align: top;
    }

    tr:nth-child(even) td { background: #f7f7f7; }

    /* Response colour coding */
    .r-love    { color: #1a7a3a; font-weight: bold; }
    .r-like    { color: #2e8b44; }
    .r-meh     { color: #a06800; }
    .r-dislike { color: #b52020; font-weight: bold; }
    .r-skip    { color: #aaa;    font-style: italic; }

    .recs-heading {
      font-size: 13px;
      font-weight: bold;
      font-family: Arial, sans-serif;
      margin-bottom: 8px;
    }

    .rec {
      margin: 5px 0;
      font-size: 13px;
    }

    .rec-num {
      display: inline-block;
      min-width: 26px;
      font-weight: bold;
      font-family: Arial, sans-serif;
    }

    .rec-pct {
      font-weight: bold;
      color: #8a5c00;
    }

    .rec-detail { color: #555; }

    @media print {
      body { padding: 16px 18px 40px; }
      .persona { page-break-inside: avoid; }
      hr { border-top-color: #aaa; }
    }
  </style>
</head>
<body>
  <h1>NA Beer Finder — Algorithm Persona Report</h1>
  <p class="report-meta">Generated: ${date} at ${time} &nbsp;·&nbsp; 30 personas &nbsp;·&nbsp; 25 clusters each</p>
  <p class="legend">
    <span><b class="r-love">Love</b> = 1.0</span>
    <span><b class="r-like">Like</b> = 0.33</span>
    <span><b class="r-meh">Meh</b> = -0.33</span>
    <span><b class="r-dislike">Dislike</b> = -1.0</span>
    <span class="r-skip">Skip = null (not counted)</span>
  </p>
${sections}
</body>
</html>`;
}

// ─── Write output ─────────────────────────────────────────────────────────────
const outPath = path.join(__dirname, 'persona-report.html');
const html    = generateReport();
fs.writeFileSync(outPath, html, 'utf8');

const kb = (fs.statSync(outPath).size / 1024).toFixed(1);
console.log(`✓  Written: ${outPath}  (${kb} KB)`);
console.log(`   ${PERSONAS.length} personas simulated against ${BEER_CLUSTERS.length} clusters`);

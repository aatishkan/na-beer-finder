// =============================================================================
// NA Beer Finder — Beer Database
// =============================================================================
// 100 alcoholic reference beers + 100 non-alcoholic beers.
// Each beer is rated 1–10 on 8 flavor dimensions:
//   hoppiness   – intensity of hop flavor and aroma
//   bitterness  – perceived bitterness (IBU-like)
//   sweetness   – residual sugar / sweet malt character
//   maltiness   – toasty, bready, caramel malt character
//   body        – weight and fullness in the mouth
//   carbonation – level of effervescence
//   roastiness  – coffee, chocolate, burnt-grain character
//   fruitiness  – fruit esters, citrus, tropical, berry notes

// =============================================================================
// ALCOHOLIC BEERS (100) — used as quiz questions to build the taste profile
// =============================================================================
const ALCOHOLIC_BEERS = [

  // ── American IPA ────────────────────────────────────────────────────────────
  {
    id: "stone-ipa",
    clusterId: "piney-west-coast-ipas",
    name: "Stone IPA",
    brand: "Stone Brewing",
    style: "American IPA",
    country: "USA",
    description: "Very hoppy, resinous and bitter American IPA with piney and citrus notes.",
    ratings: { hoppiness: 9, bitterness: 9, sweetness: 2, maltiness: 3, body: 6, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "sierra-nevada-torpedo",
    clusterId: "citrusy-west-coast-ipas",
    name: "Torpedo Extra IPA",
    brand: "Sierra Nevada",
    style: "American IPA",
    country: "USA",
    description: "Bold West Coast IPA with aggressive dry-hop pine and citrus character.",
    ratings: { hoppiness: 9, bitterness: 8, sweetness: 2, maltiness: 3, body: 6, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "dogfish-head-60-min",
    clusterId: "classic-american-ipas",
    name: "60 Minute IPA",
    brand: "Dogfish Head",
    style: "American IPA",
    country: "USA",
    description: "Continually hopped IPA balancing bitterness with subtle caramel and malt notes.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 3, maltiness: 5, body: 5, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "goose-island-ipa",
    clusterId: "classic-american-ipas",
    name: "IPA",
    brand: "Goose Island",
    style: "American IPA",
    country: "USA",
    description: "Classic American IPA with citrus and pine hop character over a clean malt base.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 3, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "bells-two-hearted",
    clusterId: "classic-american-ipas",
    name: "Two Hearted Ale",
    brand: "Bell's Brewery",
    style: "American IPA",
    country: "USA",
    description: "Centennial hop-forward IPA with prominent grapefruit and floral aromas.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 3, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "lagunitas-ipa",
    clusterId: "classic-american-ipas",
    name: "IPA",
    brand: "Lagunitas",
    style: "American IPA",
    country: "USA",
    description: "West Coast-leaning IPA with big hoppy bitterness and a toasty malt backbone.",
    ratings: { hoppiness: 8, bitterness: 8, sweetness: 2, maltiness: 4, body: 5, carbonation: 7, roastiness: 2, fruitiness: 4 }
  },
  {
    id: "founders-centennial-ipa",
    clusterId: "classic-american-ipas",
    name: "Centennial IPA",
    brand: "Founders Brewing",
    style: "American IPA",
    country: "USA",
    description: "Floral and citrusy IPA with bold hop bitterness and a crisp finish.",
    ratings: { hoppiness: 8, bitterness: 8, sweetness: 2, maltiness: 3, body: 5, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "anchor-liberty-ale",
    clusterId: "classic-american-ipas",
    name: "Liberty Ale",
    brand: "Anchor Brewing",
    style: "American IPA",
    country: "USA",
    description: "Pioneer American IPA with dry-hopped floral and citrus character.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 3, maltiness: 4, body: 5, carbonation: 5, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "odell-ipa",
    clusterId: "classic-american-ipas",
    name: "IPA",
    brand: "Odell Brewing",
    style: "American IPA",
    country: "USA",
    description: "Smooth and balanced IPA with floral and spice hop notes over a light malt base.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 3, maltiness: 3, body: 5, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "bear-republic-racer5",
    clusterId: "citrusy-west-coast-ipas",
    name: "Racer 5 IPA",
    brand: "Bear Republic",
    style: "American IPA",
    country: "USA",
    description: "Bold West Coast IPA with assertive bitterness and citrus-pine hop aroma.",
    ratings: { hoppiness: 9, bitterness: 8, sweetness: 2, maltiness: 3, body: 5, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "cigar-city-jai-alai",
    clusterId: "classic-american-ipas",
    name: "Jai Alai IPA",
    brand: "Cigar City",
    style: "American IPA",
    country: "USA",
    description: "Florida IPA with citrus and tropical hop character and a caramel malt backbone.",
    ratings: { hoppiness: 8, bitterness: 8, sweetness: 3, maltiness: 4, body: 6, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "oskar-blues-pinner",
    clusterId: "session-ipas",
    name: "Pinner Throwback IPA",
    brand: "Oskar Blues",
    style: "Session IPA",
    country: "USA",
    description: "Session IPA with complex tropical hop punch at a sessionable alcohol level.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },

  // ── Hazy / New England IPA ──────────────────────────────────────────────────
  {
    id: "alchemist-heady-topper",
    clusterId: "neipa-classics",
    name: "Heady Topper",
    brand: "The Alchemist",
    style: "Double IPA",
    country: "USA",
    description: "Legendary double IPA, hazy with tropical and citrus juice-forward hops.",
    ratings: { hoppiness: 9, bitterness: 5, sweetness: 4, maltiness: 4, body: 7, carbonation: 5, roastiness: 1, fruitiness: 8 }
  },
  {
    id: "tree-house-julius",
    clusterId: "neipa-classics",
    name: "Julius",
    brand: "Tree House Brewing",
    style: "Hazy IPA",
    country: "USA",
    description: "Silky, juice-forward New England IPA with orange and tropical fruit character.",
    ratings: { hoppiness: 8, bitterness: 4, sweetness: 4, maltiness: 3, body: 6, carbonation: 4, roastiness: 1, fruitiness: 9 }
  },
  {
    id: "voodoo-ranger-juicy-haze",
    clusterId: "light-hazy-ipas",
    name: "Juicy Haze IPA",
    brand: "New Belgium",
    style: "Hazy IPA",
    country: "USA",
    description: "Accessible hazy IPA with tropical fruit notes and pleasantly low bitterness.",
    ratings: { hoppiness: 7, bitterness: 4, sweetness: 4, maltiness: 3, body: 5, carbonation: 5, roastiness: 1, fruitiness: 8 }
  },
  {
    id: "trillium-congress-st",
    clusterId: "neipa-classics",
    name: "Congress Street IPA",
    brand: "Trillium Brewing",
    style: "Hazy IPA",
    country: "USA",
    description: "Lush, hazy New England IPA with big tropical fruit and soft bitterness.",
    ratings: { hoppiness: 8, bitterness: 4, sweetness: 4, maltiness: 3, body: 6, carbonation: 4, roastiness: 1, fruitiness: 9 }
  },
  {
    id: "weldwerks-juicy-bits",
    clusterId: "neipa-classics",
    name: "Juicy Bits",
    brand: "WeldWerks Brewing",
    style: "Hazy IPA",
    country: "USA",
    description: "Tropical and mango-forward hazy IPA with a soft, pillowy mouthfeel.",
    ratings: { hoppiness: 7, bitterness: 4, sweetness: 5, maltiness: 3, body: 6, carbonation: 4, roastiness: 1, fruitiness: 9 }
  },
  {
    id: "other-half-all-green",
    clusterId: "light-hazy-ipas",
    name: "All Green Everything",
    brand: "Other Half Brewing",
    style: "Double IPA",
    country: "USA",
    description: "Verdant, resinous hazy DIPA bursting with tropical and dank hop oils.",
    ratings: { hoppiness: 9, bitterness: 5, sweetness: 3, maltiness: 3, body: 7, carbonation: 5, roastiness: 1, fruitiness: 8 }
  },
  {
    id: "dogfish-slightly-mighty",
    clusterId: "light-hazy-ipas",
    name: "Slightly Mighty IPA",
    brand: "Dogfish Head",
    style: "Hazy IPA",
    country: "USA",
    description: "Low-calorie hazy IPA with tropical fruit and subtle coconut notes.",
    ratings: { hoppiness: 6, bitterness: 4, sweetness: 4, maltiness: 3, body: 4, carbonation: 5, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "alchemist-focal-banger",
    clusterId: "neipa-classics",
    name: "Focal Banger IPA",
    brand: "The Alchemist",
    style: "Hazy IPA",
    country: "USA",
    description: "Classic Vermont-style hazy IPA with citrus and stone fruit character.",
    ratings: { hoppiness: 8, bitterness: 4, sweetness: 4, maltiness: 3, body: 6, carbonation: 5, roastiness: 1, fruitiness: 8 }
  },

  // ── West Coast IPA ──────────────────────────────────────────────────────────
  {
    id: "firestone-union-jack",
    clusterId: "citrusy-west-coast-ipas",
    name: "Union Jack IPA",
    brand: "Firestone Walker",
    style: "West Coast IPA",
    country: "USA",
    description: "Resinous, piney West Coast IPA with a bold, dry bitter finish.",
    ratings: { hoppiness: 9, bitterness: 9, sweetness: 2, maltiness: 3, body: 6, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "ballast-point-sculpin",
    clusterId: "citrusy-west-coast-ipas",
    name: "Sculpin IPA",
    brand: "Ballast Point",
    style: "West Coast IPA",
    country: "USA",
    description: "Award-winning IPA with apricot, peach, and grapefruit over biting bitterness.",
    ratings: { hoppiness: 9, bitterness: 8, sweetness: 3, maltiness: 3, body: 5, carbonation: 7, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "russian-river-pliny",
    clusterId: "piney-west-coast-ipas",
    name: "Pliny the Elder",
    brand: "Russian River",
    style: "Double IPA",
    country: "USA",
    description: "Legendary double IPA with intense hop aroma and clean, controlled bitterness.",
    ratings: { hoppiness: 10, bitterness: 9, sweetness: 2, maltiness: 3, body: 7, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "green-flash-west-coast",
    clusterId: "piney-west-coast-ipas",
    name: "West Coast IPA",
    brand: "Green Flash",
    style: "West Coast IPA",
    country: "USA",
    description: "Quintessential West Coast IPA with grapefruit, pine, and assertive bitterness.",
    ratings: { hoppiness: 9, bitterness: 9, sweetness: 2, maltiness: 3, body: 5, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "stone-enjoy-by",
    clusterId: "piney-west-coast-ipas",
    name: "Enjoy By IPA",
    brand: "Stone Brewing",
    style: "West Coast IPA",
    country: "USA",
    description: "Extremely fresh-hopped West Coast IPA with intense tropical and citrus aroma.",
    ratings: { hoppiness: 9, bitterness: 9, sweetness: 2, maltiness: 3, body: 6, carbonation: 7, roastiness: 1, fruitiness: 6 }
  },

  // ── Lager ───────────────────────────────────────────────────────────────────
  {
    id: "budweiser",
    clusterId: "american-macro-lagers",
    name: "Budweiser",
    brand: "Anheuser-Busch",
    style: "American Lager",
    country: "USA",
    description: "America's classic adjunct lager — light, crisp, and clean.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 3, body: 2, carbonation: 7, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "coors-light",
    clusterId: "american-macro-lagers",
    name: "Coors Light",
    brand: "Coors",
    style: "Light Lager",
    country: "USA",
    description: "Ultra-light American lager with very mild flavor and high carbonation.",
    ratings: { hoppiness: 1, bitterness: 1, sweetness: 1, maltiness: 2, body: 1, carbonation: 8, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "miller-lite",
    clusterId: "american-macro-lagers",
    name: "Miller Lite",
    brand: "Miller",
    style: "Light Lager",
    country: "USA",
    description: "Light American lager with a slightly hoppy finish and clean, easy taste.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 1, maltiness: 2, body: 2, carbonation: 7, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "corona-extra",
    clusterId: "mexican-lagers",
    name: "Corona Extra",
    brand: "Grupo Modelo",
    style: "Mexican Lager",
    country: "Mexico",
    description: "Light Mexican lager, crisp and clean, typically served with a wedge of lime.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "modelo-especial",
    clusterId: "mexican-lagers",
    name: "Modelo Especial",
    brand: "Grupo Modelo",
    style: "Mexican Lager",
    country: "Mexico",
    description: "Pilsner-style lager with a slightly richer malt character than most Mexican lagers.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "heineken",
    clusterId: "european-lagers",
    name: "Heineken",
    brand: "Heineken",
    style: "European Lager",
    country: "Netherlands",
    description: "Premium European lager with a slightly bitter, clean hop character.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "stella-artois",
    clusterId: "european-lagers",
    name: "Stella Artois",
    brand: "AB InBev",
    style: "Belgian Pilsner",
    country: "Belgium",
    description: "Crisp Belgian pilsner-style lager with mild bitterness and a clean finish.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "pacifico",
    clusterId: "mexican-lagers",
    name: "Pacifico Clara",
    brand: "Grupo Modelo",
    style: "Mexican Lager",
    country: "Mexico",
    description: "Light and refreshing Mexican lager with subtle malt sweetness.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "pbr",
    clusterId: "american-macro-lagers",
    name: "Pabst Blue Ribbon",
    brand: "Pabst",
    style: "American Lager",
    country: "USA",
    description: "Classic American adjunct lager — straightforward and unpretentious.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 2, maltiness: 3, body: 2, carbonation: 7, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "yuengling-lager",
    clusterId: "amber-malt-lagers",
    name: "Traditional Lager",
    brand: "Yuengling",
    style: "Amber Lager",
    country: "USA",
    description: "America's oldest brewery's amber lager with caramel malt and a hoppy finish.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 3, maltiness: 5, body: 3, carbonation: 6, roastiness: 2, fruitiness: 2 }
  },

  // ── Pilsner ─────────────────────────────────────────────────────────────────
  {
    id: "pilsner-urquell",
    clusterId: "craft-pilsners",
    name: "Pilsner Urquell",
    brand: "Pilsner Urquell",
    style: "Czech Pilsner",
    country: "Czech Republic",
    description: "The original pilsner — spicy Saaz hops and a crisp golden body with soft bitterness.",
    ratings: { hoppiness: 5, bitterness: 6, sweetness: 2, maltiness: 4, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "czechvar",
    clusterId: "craft-pilsners",
    name: "Czechvar (Budvar)",
    brand: "Budějovický Budvar",
    style: "Czech Pilsner",
    country: "Czech Republic",
    description: "Rich Czech lager with Saaz hop spice and a soft, bready malt backbone.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 5, body: 4, carbonation: 6, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "bitburger",
    clusterId: "craft-pilsners",
    name: "Bitburger Premium Pils",
    brand: "Bitburger",
    style: "German Pilsner",
    country: "Germany",
    description: "Classic German pilsner with a pronounced, clean hop bitterness.",
    ratings: { hoppiness: 5, bitterness: 7, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "victory-prima-pils",
    clusterId: "craft-pilsners",
    name: "Prima Pils",
    brand: "Victory Brewing",
    style: "German Pilsner",
    country: "USA",
    description: "American craft take on German pilsner with herbal and spicy Hallertau hops.",
    ratings: { hoppiness: 6, bitterness: 7, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "lagunitas-pils",
    clusterId: "craft-pilsners",
    name: "Czech-Style Pils",
    brand: "Lagunitas",
    style: "Czech Pilsner",
    country: "USA",
    description: "Czech-inspired pilsner with clean malt and spicy noble hop character.",
    ratings: { hoppiness: 5, bitterness: 6, sweetness: 2, maltiness: 4, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 }
  },
  {
    id: "samuel-adams-noble-pils",
    clusterId: "craft-pilsners",
    name: "Noble Pils",
    brand: "Samuel Adams",
    style: "German Pilsner",
    country: "USA",
    description: "All noble-hop pilsner with a crisp, herbal, and floral hop character.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 3 }
  },

  // ── Pale Ale ────────────────────────────────────────────────────────────────
  {
    id: "sierra-nevada-pale",
    clusterId: "american-pale-ales",
    name: "Pale Ale",
    brand: "Sierra Nevada",
    style: "American Pale Ale",
    country: "USA",
    description: "The definitive American pale ale, with Cascade hop citrus and pine character.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "deschutes-mirror-pond",
    clusterId: "american-pale-ales",
    name: "Mirror Pond Pale Ale",
    brand: "Deschutes",
    style: "American Pale Ale",
    country: "USA",
    description: "Clean and balanced Pacific Northwest pale ale with floral Cascade hops.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "oskar-blues-dales",
    clusterId: "american-pale-ales",
    name: "Dale's Pale Ale",
    brand: "Oskar Blues",
    style: "American Pale Ale",
    country: "USA",
    description: "Canned craft pale ale with assertive hop aroma and clean, dry bitterness.",
    ratings: { hoppiness: 6, bitterness: 7, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "firestone-pale-31",
    clusterId: "american-pale-ales",
    name: "Pale 31",
    brand: "Firestone Walker",
    style: "American Pale Ale",
    country: "USA",
    description: "Classic California pale ale with balanced hops and smooth malt.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "fat-tire",
    clusterId: "amber-malt-lagers",
    name: "Fat Tire Amber Ale",
    brand: "New Belgium",
    style: "Amber Ale",
    country: "USA",
    description: "Smooth amber ale with toasty malt character and mild earthy hops.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 4, maltiness: 6, body: 5, carbonation: 5, roastiness: 2, fruitiness: 3 }
  },
  {
    id: "brooklyn-lager",
    clusterId: "amber-malt-lagers",
    name: "Brooklyn Lager",
    brand: "Brooklyn Brewery",
    style: "Vienna Lager",
    country: "USA",
    description: "Vienna lager-inspired amber with floral dry-hop aroma and caramel malt.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 3, maltiness: 5, body: 4, carbonation: 6, roastiness: 2, fruitiness: 3 }
  },
  {
    id: "anchor-steam",
    clusterId: "english-craft-ales",
    name: "Anchor Steam Beer",
    brand: "Anchor Brewing",
    style: "California Common",
    country: "USA",
    description: "Unique California common with caramel malt and earthy Northern Brewer hops.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 3, maltiness: 5, body: 5, carbonation: 6, roastiness: 2, fruitiness: 2 }
  },
  {
    id: "goose-island-honkers",
    clusterId: "english-craft-ales",
    name: "Honker's Ale",
    brand: "Goose Island",
    style: "English Bitter",
    country: "USA",
    description: "English-style bitter with floral hop character and toasty malt.",
    ratings: { hoppiness: 5, bitterness: 6, sweetness: 3, maltiness: 5, body: 4, carbonation: 5, roastiness: 2, fruitiness: 3 }
  },

  // ── Stout ───────────────────────────────────────────────────────────────────
  {
    id: "guinness-draught",
    clusterId: "guinness-style-stouts",
    name: "Guinness Draught",
    brand: "Guinness",
    style: "Dry Irish Stout",
    country: "Ireland",
    description: "Iconic dry Irish stout — silky with coffee and chocolate roast and nitrogen creaminess.",
    ratings: { hoppiness: 3, bitterness: 6, sweetness: 2, maltiness: 6, body: 6, carbonation: 3, roastiness: 8, fruitiness: 1 }
  },
  {
    id: "samuel-smiths-oatmeal",
    clusterId: "creamy-dark-stouts",
    name: "Oatmeal Stout",
    brand: "Samuel Smith",
    style: "Oatmeal Stout",
    country: "UK",
    description: "Rich oatmeal stout with chocolate, coffee, and a smooth, creamy body.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 4, maltiness: 7, body: 7, carbonation: 3, roastiness: 7, fruitiness: 2 }
  },
  {
    id: "left-hand-milk-stout",
    clusterId: "creamy-dark-stouts",
    name: "Milk Stout Nitro",
    brand: "Left Hand Brewing",
    style: "Milk Stout",
    country: "USA",
    description: "Smooth nitro milk stout with lactose sweetness balanced by roasted chocolate notes.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 6, maltiness: 7, body: 7, carbonation: 3, roastiness: 6, fruitiness: 2 }
  },
  {
    id: "founders-imperial-stout",
    clusterId: "imperial-stouts",
    name: "Imperial Stout",
    brand: "Founders Brewing",
    style: "Imperial Stout",
    country: "USA",
    description: "Massive imperial stout with rich chocolate, dark fruit, and intense roast.",
    ratings: { hoppiness: 4, bitterness: 7, sweetness: 5, maltiness: 8, body: 9, carbonation: 3, roastiness: 9, fruitiness: 4 }
  },
  {
    id: "oskar-blues-ten-fidy",
    clusterId: "imperial-stouts",
    name: "Ten FIDY",
    brand: "Oskar Blues",
    style: "Imperial Stout",
    country: "USA",
    description: "Thick, roasty imperial stout with chocolate, espresso, and molasses character.",
    ratings: { hoppiness: 4, bitterness: 7, sweetness: 5, maltiness: 8, body: 9, carbonation: 2, roastiness: 9, fruitiness: 3 }
  },
  {
    id: "north-coast-old-rasputin",
    clusterId: "imperial-stouts",
    name: "Old Rasputin Russian Imperial Stout",
    brand: "North Coast",
    style: "Russian Imperial Stout",
    country: "USA",
    description: "Russian Imperial Stout with intense roast, dark fruit, and complex bitterness.",
    ratings: { hoppiness: 5, bitterness: 7, sweetness: 4, maltiness: 7, body: 8, carbonation: 3, roastiness: 9, fruitiness: 4 }
  },
  {
    id: "deschutes-obsidian",
    clusterId: "guinness-style-stouts",
    name: "Obsidian Stout",
    brand: "Deschutes",
    style: "American Stout",
    country: "USA",
    description: "American stout with bright roast, chocolate, and a clean bitter finish.",
    ratings: { hoppiness: 4, bitterness: 6, sweetness: 3, maltiness: 6, body: 7, carbonation: 5, roastiness: 8, fruitiness: 2 }
  },
  {
    id: "youngs-double-chocolate",
    clusterId: "creamy-dark-stouts",
    name: "Double Chocolate Stout",
    brand: "Wells & Young's",
    style: "Milk Stout",
    country: "UK",
    description: "Decadent milk stout brewed with real chocolate and cocoa — sweet and rich.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 7, maltiness: 7, body: 7, carbonation: 4, roastiness: 6, fruitiness: 2 }
  },
  {
    id: "bells-kalamazoo-stout",
    clusterId: "guinness-style-stouts",
    name: "Kalamazoo Stout",
    brand: "Bell's Brewery",
    style: "American Stout",
    country: "USA",
    description: "Robust American stout with roasted coffee and dark chocolate character.",
    ratings: { hoppiness: 4, bitterness: 6, sweetness: 3, maltiness: 6, body: 7, carbonation: 5, roastiness: 8, fruitiness: 2 }
  },
  {
    id: "rogue-shakespeare",
    clusterId: "creamy-dark-stouts",
    name: "Shakespeare Stout",
    brand: "Rogue Ales",
    style: "Oatmeal Stout",
    country: "USA",
    description: "English-style oatmeal stout with rich chocolate and vanilla notes.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 4, maltiness: 7, body: 7, carbonation: 4, roastiness: 7, fruitiness: 2 }
  },

  // ── Porter ──────────────────────────────────────────────────────────────────
  {
    id: "founders-porter",
    clusterId: "american-porters",
    name: "Porter",
    brand: "Founders Brewing",
    style: "Robust Porter",
    country: "USA",
    description: "Robust porter with notes of chocolate, espresso, and a dry roasty finish.",
    ratings: { hoppiness: 4, bitterness: 6, sweetness: 3, maltiness: 6, body: 6, carbonation: 5, roastiness: 7, fruitiness: 2 }
  },
  {
    id: "deschutes-black-butte",
    clusterId: "american-porters",
    name: "Black Butte Porter",
    brand: "Deschutes",
    style: "Robust Porter",
    country: "USA",
    description: "America's top-selling craft porter — smooth with chocolate and coffee notes.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 4, maltiness: 6, body: 6, carbonation: 5, roastiness: 7, fruitiness: 2 }
  },
  {
    id: "anchor-porter",
    clusterId: "american-porters",
    name: "Anchor Porter",
    brand: "Anchor Brewing",
    style: "American Porter",
    country: "USA",
    description: "Classic American porter with dark chocolate malt and a rich, clean finish.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 3, maltiness: 6, body: 6, carbonation: 5, roastiness: 7, fruitiness: 2 }
  },
  {
    id: "great-lakes-edmund",
    clusterId: "american-porters",
    name: "Edmund Fitzgerald Porter",
    brand: "Great Lakes",
    style: "Robust Porter",
    country: "USA",
    description: "Award-winning robust porter with bold roast and a dark chocolate finish.",
    ratings: { hoppiness: 5, bitterness: 6, sweetness: 3, maltiness: 6, body: 7, carbonation: 5, roastiness: 8, fruitiness: 2 }
  },
  {
    id: "smuttynose-robust-porter",
    clusterId: "american-porters",
    name: "Robust Porter",
    brand: "Smuttynose",
    style: "Robust Porter",
    country: "USA",
    description: "Full-bodied porter with chocolate, coffee, and earthy hop balance.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 3, maltiness: 6, body: 6, carbonation: 5, roastiness: 7, fruitiness: 2 }
  },

  // ── Wheat / Hefeweizen ──────────────────────────────────────────────────────
  {
    id: "blue-moon",
    clusterId: "wheat-wit-beers",
    name: "Belgian White",
    brand: "Blue Moon",
    style: "Witbier",
    country: "USA",
    description: "Widely popular witbier with orange peel, coriander, and smooth wheat.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "hoegaarden",
    clusterId: "wheat-wit-beers",
    name: "Original White Ale",
    brand: "Hoegaarden",
    style: "Witbier",
    country: "Belgium",
    description: "The original Belgian witbier with orange peel, coriander, and refreshing spice.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "paulaner-hefe",
    clusterId: "bavarian-hefeweizens",
    name: "Hefeweizen",
    brand: "Paulaner",
    style: "Hefeweizen",
    country: "Germany",
    description: "Classic Bavarian hefeweizen with banana, clove, and a smooth wheaty body.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "weihenstephaner-hefe",
    clusterId: "bavarian-hefeweizens",
    name: "Hefeweissbier",
    brand: "Weihenstephan",
    style: "Hefeweizen",
    country: "Germany",
    description: "World-class Bavarian hefeweizen with banana, vanilla, and subtle clove character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "allagash-white",
    clusterId: "wheat-wit-beers",
    name: "White",
    brand: "Allagash",
    style: "Witbier",
    country: "USA",
    description: "Belgian-inspired witbier with coriander, orange peel, and a refreshing wheat finish.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "bells-oberon",
    clusterId: "approachable-craft",
    name: "Oberon Ale",
    brand: "Bell's Brewery",
    style: "American Wheat",
    country: "USA",
    description: "American wheat ale with spicy hops, orange, and a sunny wheat character.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "shock-top",
    clusterId: "wheat-wit-beers",
    name: "Belgian White",
    brand: "Shock Top",
    style: "Witbier",
    country: "USA",
    description: "Mass-market witbier with orange, lemon, and lime peel character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 3, body: 4, carbonation: 7, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "erdinger-hefe",
    clusterId: "bavarian-hefeweizens",
    name: "Weissbier",
    brand: "Erdinger",
    style: "Hefeweizen",
    country: "Germany",
    description: "Bavarian hefeweizen brewed in the traditional style with banana and clove.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 7, roastiness: 1, fruitiness: 7 }
  },

  // ── Sour / Lambic ───────────────────────────────────────────────────────────
  {
    id: "lindemans-framboise",
    clusterId: "fruited-sours",
    name: "Framboise",
    brand: "Lindemans",
    style: "Fruit Lambic",
    country: "Belgium",
    description: "Sweet Belgian raspberry lambic with tart fruit and champagne-like effervescence.",
    ratings: { hoppiness: 1, bitterness: 1, sweetness: 8, maltiness: 2, body: 3, carbonation: 8, roastiness: 1, fruitiness: 9 }
  },
  {
    id: "lindemans-peche",
    clusterId: "fruited-sours",
    name: "Pêche",
    brand: "Lindemans",
    style: "Fruit Lambic",
    country: "Belgium",
    description: "Sweet Belgian peach lambic with candy-like fruit sweetness and mild tartness.",
    ratings: { hoppiness: 1, bitterness: 1, sweetness: 8, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 9 }
  },
  {
    id: "dogfish-festina-peche",
    clusterId: "fruited-sours",
    name: "Festina Pêche",
    brand: "Dogfish Head",
    style: "Berliner Weisse",
    country: "USA",
    description: "Neo-Berliner Weisse with peach puree — refreshingly tart and lightly sweet.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 5, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "goose-island-sofie",
    clusterId: "light-belgian-ales",
    name: "Sofie",
    brand: "Goose Island",
    style: "Saison",
    country: "USA",
    description: "Belgian-style saison with citrus peel, a dry farmhouse character, and light tartness.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 3, maltiness: 3, body: 4, carbonation: 7, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "new-belgium-la-folie",
    clusterId: "complex-sours",
    name: "La Folie",
    brand: "New Belgium",
    style: "Flemish Sour",
    country: "USA",
    description: "Flemish-style sour brown ale, intensely tart with dark fruit and vinous complexity.",
    ratings: { hoppiness: 2, bitterness: 5, sweetness: 2, maltiness: 5, body: 5, carbonation: 6, roastiness: 3, fruitiness: 6 }
  },
  {
    id: "anderson-valley-gose",
    clusterId: "fruited-sours",
    name: "The Kimmie, The Yink & The Holy Gose",
    brand: "Anderson Valley",
    style: "Gose",
    country: "USA",
    description: "German-style gose with coriander, salt, and a refreshingly tart wheat character.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 3, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "destihl-gose",
    clusterId: "fruited-sours",
    name: "Here Gose Nothin'",
    brand: "Destihl Brewery",
    style: "Gose",
    country: "USA",
    description: "Clean and refreshing gose with subtle saltiness and a tart, lemony finish.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 3, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "rodenbach-grand-cru",
    clusterId: "complex-sours",
    name: "Grand Cru",
    brand: "Rodenbach",
    style: "Flemish Red Ale",
    country: "Belgium",
    description: "Complex oak-aged Flemish red ale with intense sour cherry and wine-like character.",
    ratings: { hoppiness: 2, bitterness: 5, sweetness: 2, maltiness: 5, body: 5, carbonation: 6, roastiness: 2, fruitiness: 7 }
  },

  // ── Belgian ─────────────────────────────────────────────────────────────────
  {
    id: "chimay-blue",
    clusterId: "belgian-strong-ales",
    name: "Grande Réserve (Blue)",
    brand: "Chimay",
    style: "Belgian Strong Dark",
    country: "Belgium",
    description: "Rich Trappist strong dark ale with plum, fig, and complex spice from Belgian yeast.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 6, maltiness: 7, body: 8, carbonation: 4, roastiness: 3, fruitiness: 6 }
  },
  {
    id: "duvel",
    clusterId: "belgian-strong-ales",
    name: "Golden Strong Ale",
    brand: "Duvel Moortgat",
    style: "Belgian Golden Strong",
    country: "Belgium",
    description: "Deceptively strong Belgian golden ale with fruity esters, spice, and a dry finish.",
    ratings: { hoppiness: 5, bitterness: 6, sweetness: 4, maltiness: 4, body: 6, carbonation: 8, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "leffe-blonde",
    clusterId: "light-belgian-ales",
    name: "Blonde",
    brand: "Leffe",
    style: "Belgian Blonde",
    country: "Belgium",
    description: "Belgian abbey blonde with fruity sweetness, spice, and a smooth malt character.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 5, maltiness: 4, body: 5, carbonation: 5, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "delirium-tremens",
    clusterId: "belgian-strong-ales",
    name: "Delirium Tremens",
    brand: "Huyghe",
    style: "Belgian Golden Strong",
    country: "Belgium",
    description: "Strong golden Belgian ale with spicy yeast, fruity esters, and a warming finish.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 5, maltiness: 4, body: 7, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "orval",
    clusterId: "light-belgian-ales",
    name: "Trappist Ale",
    brand: "Orval",
    style: "Belgian Pale Ale",
    country: "Belgium",
    description: "Unique dry-hopped Trappist ale with earthy Brettanomyces and hoppy bitterness.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 2, maltiness: 4, body: 5, carbonation: 7, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "st-bernardus-abt12",
    clusterId: "belgian-strong-ales",
    name: "Abt 12",
    brand: "St. Bernardus",
    style: "Belgian Quadrupel",
    country: "Belgium",
    description: "World-class Belgian quadrupel with rich caramel, dark fruit, and complex spice.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 7, maltiness: 8, body: 9, carbonation: 4, roastiness: 3, fruitiness: 7 }
  },

  // ── Amber / Red ─────────────────────────────────────────────────────────────
  {
    id: "dos-equis-amber",
    clusterId: "amber-malt-lagers",
    name: "Lager Especial Ambar",
    brand: "Dos Equis",
    style: "Vienna Lager",
    country: "Mexico",
    description: "Smooth Vienna-style dark lager with caramel malt and mild hops.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 4, maltiness: 6, body: 4, carbonation: 6, roastiness: 2, fruitiness: 2 }
  },
  {
    id: "samuel-adams-boston-lager",
    clusterId: "amber-malt-lagers",
    name: "Boston Lager",
    brand: "Samuel Adams",
    style: "Vienna Lager",
    country: "USA",
    description: "Vienna lager with noble hops and rich caramel malt in perfect balance.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 4, maltiness: 6, body: 5, carbonation: 6, roastiness: 2, fruitiness: 3 }
  },
  {
    id: "alaskan-amber",
    clusterId: "dark-amber-lagers",
    name: "Amber",
    brand: "Alaskan Brewing",
    style: "Altbier",
    country: "USA",
    description: "German alt-style amber with toasted malt and mild Pacific Northwest hops.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 4, maltiness: 6, body: 5, carbonation: 5, roastiness: 2, fruitiness: 3 }
  },
  {
    id: "negra-modelo",
    clusterId: "dark-amber-lagers",
    name: "Negra Modelo",
    brand: "Grupo Modelo",
    style: "Munich Dunkel",
    country: "Mexico",
    description: "Munich-style dark lager with caramel, chocolate notes, and a smooth finish.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 4, maltiness: 6, body: 4, carbonation: 6, roastiness: 3, fruitiness: 2 }
  },
  {
    id: "shiner-bock",
    clusterId: "dark-amber-lagers",
    name: "Shiner Bock",
    brand: "Spoetzl Brewery",
    style: "Dark Lager",
    country: "USA",
    description: "Texas-style dark lager with caramel sweetness and a smooth, slightly roasty finish.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 5, maltiness: 6, body: 5, carbonation: 5, roastiness: 3, fruitiness: 2 }
  },

  // ── Light / Approachable Craft ──────────────────────────────────────────────
  {
    id: "bud-light",
    clusterId: "american-macro-lagers",
    name: "Bud Light",
    brand: "Anheuser-Busch",
    style: "Light Lager",
    country: "USA",
    description: "Light American lager with even milder flavor and body than Budweiser.",
    ratings: { hoppiness: 1, bitterness: 1, sweetness: 1, maltiness: 2, body: 1, carbonation: 8, roastiness: 1, fruitiness: 1 }
  },
  {
    id: "kona-big-wave",
    clusterId: "approachable-craft",
    name: "Big Wave Golden Ale",
    brand: "Kona Brewing",
    style: "Golden Ale",
    country: "USA",
    description: "Light and tropical golden ale with subtle hop character and a smooth, refreshing finish.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 4 }
  },
  {
    id: "goose-island-312",
    clusterId: "approachable-craft",
    name: "312 Urban Wheat Ale",
    brand: "Goose Island",
    style: "American Wheat",
    country: "USA",
    description: "Popular American wheat ale with spicy Cascade hops and a smooth, citrusy finish.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "leinenkugel-summer-shandy",
    clusterId: "approachable-craft",
    name: "Summer Shandy",
    brand: "Leinenkugel's",
    style: "Shandy",
    country: "USA",
    description: "Refreshing wheat beer blended with natural lemonade flavor — sweet, citrusy, and easy-drinking.",
    ratings: { hoppiness: 1, bitterness: 1, sweetness: 7, maltiness: 2, body: 3, carbonation: 6, roastiness: 1, fruitiness: 7 }
  },

  // ── Session / Light Craft ───────────────────────────────────────────────────
  {
    id: "founders-all-day",
    clusterId: "session-ipas",
    name: "All Day IPA",
    brand: "Founders Brewing",
    style: "Session IPA",
    country: "USA",
    description: "Complex hop character at a sessionable alcohol level — surprisingly full-flavored.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 2, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 }
  },
  {
    id: "firestone-easy-jack",
    clusterId: "session-ipas",
    name: "Easy Jack",
    brand: "Firestone Walker",
    style: "Session IPA",
    country: "USA",
    description: "Light session IPA with tropical fruit notes and refreshing drinkability.",
    ratings: { hoppiness: 6, bitterness: 5, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 }
  },
  {
    id: "deschutes-table-beer",
    clusterId: "approachable-craft",
    name: "Table Beer",
    brand: "Deschutes",
    style: "Session Ale",
    country: "USA",
    description: "Low-ABV session ale with subtle hop presence and easy, food-friendly drinkability.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 3, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 3 }
  },
  {
    id: "voodoo-ranger-american-haze",
    clusterId: "light-hazy-ipas",
    name: "American Haze",
    brand: "New Belgium",
    style: "Hazy Pale Ale",
    country: "USA",
    description: "Easy-drinking light hazy ale with tropical fruit and soft bitterness.",
    ratings: { hoppiness: 5, bitterness: 3, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 7 }
  },
  {
    id: "new-belgium-voodoo-ranger-ipa",
    clusterId: "session-ipas",
    name: "Voodoo Ranger IPA",
    brand: "New Belgium",
    style: "American IPA",
    country: "USA",
    description: "Approachable American IPA with citrus and pine hops and a clean, bright finish.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 3, maltiness: 3, body: 5, carbonation: 6, roastiness: 1, fruitiness: 5 }
  }
];

// =============================================================================
// NON-ALCOHOLIC BEERS (100) — the recommendation pool
// =============================================================================
const NA_BEERS = [

  // ── Athletic Brewing Co. (USA) ──────────────────────────────────────────────
  {
    id: "athletic-run-wild",
    name: "Run Wild IPA",
    brand: "Athletic Brewing Co.",
    style: "IPA",
    country: "USA",
    description: "The most popular NA IPA — balanced West Coast hops with light malt.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/run-wild-non-alcoholic-ipa-by-athletic-brewing.png"
  },
  {
    id: "athletic-free-wave",
    name: "Free Wave Hazy IPA",
    brand: "Athletic Brewing Co.",
    style: "Hazy IPA",
    country: "USA",
    description: "Hazy and tropical NA IPA with mango, citrus, and soft bitterness.",
    ratings: { hoppiness: 7, bitterness: 5, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://images.openfoodfacts.org/images/products/085/535/200/8484/front_en.12.400.jpg"
  },
  {
    id: "athletic-upside-dawn",
    name: "Upside Dawn Golden Ale",
    brand: "Athletic Brewing Co.",
    style: "Golden Ale",
    country: "USA",
    description: "Light and crisp NA golden ale with delicate malt and subtle floral hops.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 3, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 4 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/upside-dawn-by-athletic-brewing-na-beer.png"
  },
  {
    id: "athletic-all-out-dark",
    name: "All Out Extra Dark",
    brand: "Athletic Brewing Co.",
    style: "Dark Ale",
    country: "USA",
    description: "Bold NA dark ale with chocolate and roasted malt character and a dry finish.",
    ratings: { hoppiness: 4, bitterness: 6, sweetness: 3, maltiness: 6, body: 6, carbonation: 4, roastiness: 8, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/can-of-all-out-stout-non-alcoholic-beer-by-athletic.png"
  },
  {
    id: "athletic-cerveza",
    name: "Cerveza Athletica",
    brand: "Athletic Brewing Co.",
    style: "Light Lager",
    country: "USA",
    description: "Crisp and refreshing NA Mexican-style cerveza with a clean, light finish.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 3 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/can-of-cerveza-athletica-non-alcoholic-beer-by-athletic-brewing.png"
  },
  {
    id: "athletic-lite",
    name: "Athletic Lite",
    brand: "Athletic Brewing Co.",
    style: "Light Lager",
    country: "USA",
    description: "Ultra-light NA craft lager — clean, refreshing, and low calorie.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/085/535/200/8736/front_en.22.400.jpg"
  },
  {
    id: "athletic-wits-peak",
    name: "Wit's Peak White Ale",
    brand: "Athletic Brewing Co.",
    style: "Witbier",
    country: "USA",
    description: "Belgian-inspired NA wit with orange peel and coriander for a light, refreshing character.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/wits-peak-non-alcoholic-beer-athletic-brewing-company.png"
  },
  {
    id: "athletic-oktoberfest",
    name: "Oktoberfest",
    brand: "Athletic Brewing Co.",
    style: "Märzen",
    country: "USA",
    description: "Seasonal NA Märzen with rich toasty malt, caramel, and a clean lager finish.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 5, maltiness: 7, body: 6, carbonation: 5, roastiness: 2, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/08/fest-beer-non-alcoholic-beer-by-athletic-brewing.png"
  },

  // ── Heineken / Major International ─────────────────────────────────────────
  {
    id: "heineken-00",
    name: "Heineken 0.0",
    brand: "Heineken",
    style: "Lager",
    country: "Netherlands",
    description: "Crisp and refreshing NA lager with the clean, balanced taste of original Heineken.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/871/200/005/0368/front_fr.40.400.jpg"
  },
  {
    id: "budweiser-zero",
    name: "Budweiser Zero",
    brand: "Anheuser-Busch",
    style: "Lager",
    country: "USA",
    description: "Light and clean NA American lager with Budweiser's signature smooth, crisp taste.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Budweiser-Zero.png"
  },
  {
    id: "corona-cero",
    name: "Corona Cero",
    brand: "Grupo Modelo",
    style: "Mexican Lager",
    country: "Mexico",
    description: "NA Mexican lager — crisp and refreshing with Corona's signature clean character.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://wisebartender.co.uk/cdn/shop/files/corona-cero-alcohol-free-lager-00-abv-Wise_Bartender.png?v=1761650599"
  },
  {
    id: "coors-edge",
    name: "Coors Edge",
    brand: "Coors",
    style: "Light Lager",
    country: "USA",
    description: "NA version of Coors with a light, clean body and refreshing crispness.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/005/632/701/3032/front_en.11.400.jpg"
  },
  {
    id: "becks-blue",
    name: "Beck's Blue",
    brand: "Beck's",
    style: "Lager",
    country: "Germany",
    description: "Clean and crisp NA German lager with a subtle, balanced malt character.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/000/004/206/1946/front_it.21.400.jpg"
  },

  // ── Clausthaler ─────────────────────────────────────────────────────────────
  {
    id: "clausthaler-original",
    name: "Clausthaler Original",
    brand: "Clausthaler",
    style: "Lager",
    country: "Germany",
    description: "The pioneering German NA lager, balanced with malt sweetness and mild hop bitterness.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 3, maltiness: 4, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/000/004/053/4305/front_fr.23.400.jpg"
  },
  {
    id: "clausthaler-dry-hopped",
    name: "Clausthaler Dry Hopped",
    brand: "Clausthaler",
    style: "Hoppy Lager",
    country: "Germany",
    description: "Clausthaler's NA lager dry-hopped with Cascade for citrus and floral notes.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 4 },
    imageUrl: "https://wisebartender.co.uk/cdn/shop/files/clausthaler-dry-hopped-alcohol-free-beer-05-abv-399306.png?v=1742567828"
  },
  {
    id: "clausthaler-unfiltered",
    name: "Clausthaler Unfiltered",
    brand: "Clausthaler",
    style: "Unfiltered Lager",
    country: "Germany",
    description: "Hazy NA lager with a fuller, smoother malt character from being left unfiltered.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 3, maltiness: 5, body: 4, carbonation: 6, roastiness: 1, fruitiness: 3 },
    imageUrl: ""
  },
  {
    id: "clausthaler-grapefruit",
    name: "Clausthaler Grapefruit",
    brand: "Clausthaler",
    style: "Fruit Lager",
    country: "Germany",
    description: "Refreshing NA lager with natural grapefruit, balancing citrus sweetness and bitterness.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 5, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://images.openfoodfacts.org/images/products/405/340/020/6806/front_en.3.400.jpg"
  },

  // ── German / European Wheat ─────────────────────────────────────────────────
  {
    id: "weihenstephaner-alkoholfrei",
    name: "Hefeweissbier Alkoholfrei",
    brand: "Weihenstephan",
    style: "Hefeweizen",
    country: "Germany",
    description: "Authentic Bavarian NA hefeweizen with classic banana and clove character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://www.weihenstephaner.de/strapi/uploads/HWB_alkfrei_a3933bfd6a.png"
  },
  {
    id: "erdinger-alkoholfrei",
    name: "Erdinger Alkoholfrei",
    brand: "Erdinger",
    style: "Hefeweizen",
    country: "Germany",
    description: "Bavarian NA wheat beer with light banana notes, added electrolytes, and refreshing character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://images.openfoodfacts.org/images/products/400/210/324/8118/front_en.10.400.jpg"
  },
  {
    id: "paulaner-hefe-alkoholfrei",
    name: "Hefe-Weißbier Alkoholfrei",
    brand: "Paulaner",
    style: "Hefeweizen",
    country: "Germany",
    description: "Classic Bavarian NA hefeweizen with wheat, banana, and subtle clove.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 4, body: 5, carbonation: 6, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://germanbeer.co.uk/wp-content/uploads/2025/07/Paulaner-Weissbier-0.0.png"
  },
  {
    id: "schneider-alkoholfrei",
    name: "TAP 3 Mein Alkoholfreies",
    brand: "Schneider Weisse",
    style: "Hefeweizen",
    country: "Germany",
    description: "Unfiltered NA Bavarian wheat beer with rich wheat and fruity yeast character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 5, body: 6, carbonation: 5, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://www.honest-rare.de/images/detailed/36/9416-D.png"
  },

  // ── German Pilsner / Lager ───────────────────────────────────────────────────
  {
    id: "bitburger-drive",
    name: "Bitburger Drive",
    brand: "Bitburger",
    style: "Pilsner",
    country: "Germany",
    description: "NA version of Germany's classic pilsner with clean, crisp hop bitterness.",
    ratings: { hoppiness: 4, bitterness: 5, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/002/050/700/0655/front_fr.8.400.jpg"
  },
  {
    id: "krombacher-na",
    name: "Krombacher Non-Alcoholic",
    brand: "Krombacher",
    style: "Pilsner",
    country: "Germany",
    description: "Crisp German NA pilsner with clean bitterness and light, approachable malt.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/400/828/791/4498/front_en.12.400.jpg"
  },
  {
    id: "st-pauli-na",
    name: "St. Pauli Girl N.A.",
    brand: "St. Pauli",
    style: "Lager",
    country: "Germany",
    description: "Clean NA German lager with mild malt and subtle bitterness.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://halftimebeverage.com/media/catalog/product/cache/6b78ac9ed927a3c2db42a3c84dab4ce5/6/0/6040.png"
  },
  {
    id: "paulaner-alkoholfrei-lager",
    name: "Paulaner Alkoholfrei Lager",
    brand: "Paulaner",
    style: "Lager",
    country: "Germany",
    description: "Clean, crisp NA German lager with a soft malt body.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 4, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/406/660/030/1011/front_de.6.400.jpg"
  },

  // ── Guinness ─────────────────────────────────────────────────────────────────
  {
    id: "guinness-00",
    name: "Guinness 0.0",
    brand: "Guinness",
    style: "Dry Stout",
    country: "Ireland",
    description: "The iconic dry stout reimagined as NA — same roasted character and creamy head.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 2, maltiness: 6, body: 6, carbonation: 3, roastiness: 8, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/500/021/302/4959/front_en.25.400.jpg"
  },

  // ── BrewDog ──────────────────────────────────────────────────────────────────
  {
    id: "brewdog-punk-af",
    name: "Punk AF",
    brand: "BrewDog",
    style: "IPA",
    country: "Scotland",
    description: "NA version of the flagship Punk IPA with tropical citrus and pine hops.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://images.openfoodfacts.org/images/products/505/602/542/1370/front_en.3.400.jpg"
  },
  {
    id: "brewdog-nanny-state",
    name: "Nanny State",
    brand: "BrewDog",
    style: "Pale Ale",
    country: "Scotland",
    description: "Low-calorie NA ale packed with Centennial hops for intense aroma and citrus character.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 2, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://images.openfoodfacts.org/images/products/506/015/491/0674/front_fr.21.400.jpg"
  },
  {
    id: "brewdog-elvis-juice-af",
    name: "Elvis Juice 0%",
    brand: "BrewDog",
    style: "Citrus IPA",
    country: "Scotland",
    description: "NA grapefruit-infused IPA with bold citrus hop character and tropical aroma.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://images.openfoodfacts.org/images/products/505/602/541/3061/front_en.12.400.jpg"
  },
  {
    id: "brewdog-lost-af",
    name: "Lost AF",
    brand: "BrewDog",
    style: "Pale Ale",
    country: "Scotland",
    description: "Light and refreshing NA pale ale with citrus and tropical hop notes.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://images.openfoodfacts.org/images/products/505/602/544/0272/front_en.7.400.jpg"
  },
  {
    id: "brewdog-af-hazy",
    name: "Hazy AF Pale Ale",
    brand: "BrewDog",
    style: "Hazy Pale Ale",
    country: "Scotland",
    description: "Soft and juicy NA hazy pale ale with tropical and stone fruit character.",
    ratings: { hoppiness: 6, bitterness: 4, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Hazy-AF-IPA-Non-Alcoholic-Beer-by-Brewdog.png"
  },

  // ── Lagunitas ────────────────────────────────────────────────────────────────
  {
    id: "lagunitas-ipna",
    name: "IPNA",
    brand: "Lagunitas",
    style: "IPA",
    country: "USA",
    description: "Hop-forward NA IPA with bold citrus and pine bitterness from a California craft giant.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 2, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://images.openfoodfacts.org/images/products/072/383/013/7127/front_en.4.400.jpg"
  },

  // ── Mikkeller ────────────────────────────────────────────────────────────────
  {
    id: "mikkeller-drinkin-sun",
    name: "Drink'in The Sun",
    brand: "Mikkeller",
    style: "Wheat IPA",
    country: "Denmark",
    description: "Hazy NA wheat IPA with tropical fruit notes and a soft, juicy character.",
    ratings: { hoppiness: 6, bitterness: 4, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://images.openfoodfacts.org/images/products/574/001/711/0136/front_fi.4.400.jpg"
  },
  {
    id: "mikkeller-henry-sally",
    name: "Henry and His Science",
    brand: "Mikkeller",
    style: "Pale Ale",
    country: "Denmark",
    description: "Dry, tropical NA pale ale driven by Mikkellensis yeast, with passionfruit and pineapple esters and a crisp, lightly tart finish.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 2, maltiness: 2, body: 3, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://www.thesobrmarket.com/cdn/shop/files/Mikkeller_Non_Alcoholic_Henry_Science_2048.png?v=1770405757"
  },
  {
    id: "mikkeller-limbo-raspberry",
    name: "Limbo Raspberry",
    brand: "Mikkeller",
    style: "Fruit Beer",
    country: "Denmark",
    description: "Light NA beer with vibrant raspberry fruitiness and a pleasantly tart finish.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 6, maltiness: 2, body: 3, carbonation: 6, roastiness: 1, fruitiness: 9 },
    imageUrl: "https://upsidedrinks.com/cdn/shop/files/1_can_fat_355ml_6_ad8f7646-0807-442b-babf-3aeaabd9ced4.png?v=1718979149"
  },
  {
    id: "mikkeller-raspberry-bliss",
    name: "Mango Dragonfruit Sour",
    brand: "Untitled Art",
    style: "Sour",
    country: "USA",
    description: "Tropical NA fruited sour bursting with mango, guava and dragonfruit, crisp and tart.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 6, maltiness: 2, body: 3, carbonation: 6, roastiness: 1, fruitiness: 9 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2025/05/dragonfruit-untitled-art-1.png"
  },
  {
    id: "mikkeller-racing-beer",
    name: "Racing Beer",
    brand: "Mikkeller",
    style: "Lager",
    country: "Denmark",
    description: "Clean and light NA lager designed for active lifestyles — crisp and refreshing.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://www.thebluedolphinstore.com/wp-content/uploads/2021/10/Mikeller_Energibajer.jpg"
  },
  {
    id: "mikkeller-weird-weather",
    name: "Weird Weather Witbier",
    brand: "Mikkeller",
    style: "Witbier",
    country: "Denmark",
    description: "Refreshing NA witbier with orange peel, coriander, and light spice.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://drydrinker.com/cdn/shop/files/1000px-Mikkeller_Weird_Weather_-_Non_Alcoholic_Hazy_IPA_f5b9a6c4-d701-4705-9128-cb553c65c5f8.png?v=1752232632&width=2048"
  },

  // ── Surreal Brewing ───────────────────────────────────────────────────────────
  {
    id: "surreal-natural-bridges",
    name: "Natural Bridges Kolsch Style",
    brand: "Surreal Brewing",
    style: "Kölsch",
    country: "USA",
    description: "Clean NA Kölsch with delicate malt, subtle hops, and refreshing crispness.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 3 },
    imageUrl: "https://i0.wp.com/www.thebrewsite.com/images/2020/04/surreal-natural-bridges-kolsch.jpg?resize=770%2C628&ssl=1"
  },
  {
    id: "surreal-gingersnap",
    name: "Grainwave",
    brand: "Ceria Brewing Co.",
    style: "Belgian White Ale",
    country: "USA",
    description: "Unfiltered 0.0% Belgian-style white ale brewed with blood orange peel and coriander for a citrus-forward, lightly spiced finish.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/ceria-brewing-company-non-alcoholic-wheat-beer-grainwave.png"
  },
  {
    id: "surreal-dreamland",
    name: "Irish Red Ale",
    brand: "Sober Carpenter",
    style: "Irish Red Ale",
    country: "Canada",
    description: "Full-bodied NA Irish red with malt-forward aroma and subtle caramel and roast notes.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 4, maltiness: 7, body: 6, carbonation: 5, roastiness: 4, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/can-of-sober-carpenter-non-alcoholic-irish-red-ale.png"
  },

  // ── Gruvi ────────────────────────────────────────────────────────────────────
  {
    id: "gruvi-ipa",
    name: "IPA",
    brand: "Gruvi",
    style: "IPA",
    country: "USA",
    description: "Citrus and tropical NA IPA with balanced bitterness and a clean finish.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://images.openfoodfacts.org/images/products/062/850/495/9022/front_en.3.400.jpg"
  },
  {
    id: "gruvi-pale-ale",
    name: "Pale Ale",
    brand: "Gruvi",
    style: "Pale Ale",
    country: "USA",
    description: "Clean NA pale ale with balanced citrus hop aroma and smooth malt.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/can-of-non-alcoholic-pale-ale-by-gruvi.png"
  },
  {
    id: "gruvi-sour-weisse",
    name: "Sour Weisse",
    brand: "Gruvi",
    style: "Sour",
    country: "USA",
    description: "NA sour wheat beer with bright tartness and a refreshing, light finish.",
    ratings: { hoppiness: 1, bitterness: 3, sweetness: 4, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/02/sour-weisse-by-gruvi.png"
  },
  {
    id: "gruvi-stout",
    name: "Stout",
    brand: "Gruvi",
    style: "Stout",
    country: "USA",
    description: "Smooth NA stout with chocolate and coffee character and a medium body.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 4, maltiness: 6, body: 6, carbonation: 4, roastiness: 7, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/can-of-non-alcoholic-stout-by-gruvi.png"
  },
  {
    id: "gruvi-amber",
    name: "Freedom Amber",
    brand: "Go Brewing",
    style: "Amber Ale",
    country: "USA",
    description: "Bold, malt-forward NA amber with caramel and toasted-malt richness and low bitterness.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 5, maltiness: 7, body: 5, carbonation: 5, roastiness: 3, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2024/10/freedom-amber-non-alcoholic-amber-beer-by-go-brewing.png"
  },
  {
    id: "gruvi-lager",
    name: "Lager",
    brand: "Gruvi",
    style: "Lager",
    country: "USA",
    description: "Clean, crisp NA lager with mild malt and subtle bitterness.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/a-can-of-non-alcoholic-golden-lager-by-gruvi.png"
  },
  {
    id: "gruvi-lime-salt-gose",
    name: "Watermelon Gose",
    brand: "Untitled Art",
    style: "Gose",
    country: "USA",
    description: "Tart, sessionable NA gose brewed with real watermelon, key lime and sea salt.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 5, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Watermelon-Gose-by-Untitled-Art-Non-Alcoholic-Beer.webp"
  },

  // ── Bravus Brewing ───────────────────────────────────────────────────────────
  {
    id: "bravus-ipa",
    name: "IPA",
    brand: "Bravus Brewing",
    style: "IPA",
    country: "USA",
    description: "West Coast-style NA IPA with citrus and pine hops and a clean bitter finish.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 2, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://images.openfoodfacts.org/images/products/085/002/908/0275/front_en.3.400.jpg"
  },
  {
    id: "bravus-oatmeal-dark",
    name: "Oatmeal Dark",
    brand: "Bravus Brewing",
    style: "Dark Ale",
    country: "USA",
    description: "Smooth NA dark ale with oatmeal creaminess, chocolate, and coffee notes.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 4, maltiness: 6, body: 6, carbonation: 4, roastiness: 7, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Bravus-Oatmeal-Stout-Non-Alcoholic-Beer.png"
  },
  {
    id: "bravus-raspberry-gose",
    name: "Raspberry Gose",
    brand: "Bravus Brewing",
    style: "Gose",
    country: "USA",
    description: "Tart NA gose brewed with raspberry puree — bright fruity acidity and subtle saltiness.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 6, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Bravus-Brewing-Raspberry-Gose-Non-Alcoholic-Beer.png"
  },
  {
    id: "bravus-blood-orange-ipa",
    name: "Blood Orange IPA",
    brand: "Bravus Brewing",
    style: "Fruit IPA",
    country: "USA",
    description: "Bright NA IPA with vibrant blood orange fruitiness and citrus hop character.",
    ratings: { hoppiness: 6, bitterness: 5, sweetness: 5, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 9 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Bravus-Blood-Orange-IPA-Non-Alcoholic-Beer.png"
  },
  {
    id: "bravus-peanut-butter-dark",
    name: "Peanut Butter Dark",
    brand: "Bravus Brewing",
    style: "Dark Ale",
    country: "USA",
    description: "Unique NA dark ale with rich peanut butter and chocolate malt notes.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 6, maltiness: 7, body: 7, carbonation: 3, roastiness: 6, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/086/343/800/0383/front_en.3.400.jpg"
  },
  {
    id: "bravus-watermelon-wheat",
    name: "Watermelon Wheat",
    brand: "Bravus Brewing",
    style: "Fruit Wheat",
    country: "USA",
    description: "Light NA wheat beer with fresh watermelon sweetness and easy refreshment.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 7, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 8 },
    imageUrl: ""
  },
  {
    id: "bravus-amber",
    name: "Amber Ale",
    brand: "Bravus Brewing",
    style: "Amber Ale",
    country: "USA",
    description: "NA amber ale with caramel malt and balanced earthy hops.",
    ratings: { hoppiness: 4, bitterness: 4, sweetness: 4, maltiness: 6, body: 5, carbonation: 5, roastiness: 2, fruitiness: 3 },
    imageUrl: "https://beerfordriving.com/media/beverages/1773038631140-c995ecdfbbb23a2965b683ef7b88d8ac_640x640.jpg"
  },
  {
    id: "bravus-citrus-ipa",
    name: "West Coast IPA",
    brand: "Best Day Brewing",
    style: "West Coast IPA",
    country: "USA",
    description: "Classic West Coast NA IPA with Cascade citrus and pine, firm bitterness and clean malt.",
    ratings: { hoppiness: 8, bitterness: 7, sweetness: 2, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/03/best-day-west-coast-ipa.webp"
  },
  {
    id: "bravus-smoked-porter",
    name: "Coconut Porter",
    brand: "Bravus Brewing",
    style: "Porter",
    country: "USA",
    description: "Medium-bodied NA porter marrying roasty dark malt with creamy coconut and cocoa.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 6, maltiness: 7, body: 6, carbonation: 4, roastiness: 7, fruitiness: 2 },
    imageUrl: "https://proofnomore.com/cdn/shop/files/bravus-brewing-non-alcoholic-coconut-porter-12oz-non-alcoholic-beer-590_1200x1200.png?v=1737084561"
  },

  // ── Partake Brewing ──────────────────────────────────────────────────────────
  {
    id: "partake-ipa",
    name: "IPA",
    brand: "Partake Brewing",
    style: "IPA",
    country: "Canada",
    description: "Light-bodied NA IPA with citrus and floral hops and a refreshing bitter finish.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 2, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/partake-brewing-non-alcoholic-ipa.png"
  },
  {
    id: "partake-pale",
    name: "Pale",
    brand: "Partake Brewing",
    style: "Pale Ale",
    country: "Canada",
    description: "Clean NA pale ale with balanced hoppy bitterness and golden malt.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 4 },
    imageUrl: "https://images.openfoodfacts.org/images/products/062/811/046/5054/front_fr.3.400.jpg"
  },
  {
    id: "partake-blonde",
    name: "Blonde",
    brand: "Partake Brewing",
    style: "Blonde Ale",
    country: "Canada",
    description: "Light and refreshing NA blonde ale with delicate floral hops.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 3 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/can-of-partake-brewing-non-alcoholic-blonde-ale.png"
  },
  {
    id: "partake-dark",
    name: "Dark",
    brand: "Partake Brewing",
    style: "Dark Ale",
    country: "Canada",
    description: "Smooth NA dark ale with chocolate malt notes and a clean, dry finish.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 3, maltiness: 6, body: 5, carbonation: 5, roastiness: 7, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/partake-dark-non-alcoholic-beer.png"
  },
  {
    id: "partake-brut-ipa",
    name: "Non-Alcoholic Hazy Pale Ale",
    brand: "Collective Arts Brewing",
    style: "Hazy Pale Ale",
    country: "Canada",
    description: "New England-style hazy pale ale with Mosaic and Citra hops for juicy tropical fruit and low bitterness.",
    ratings: { hoppiness: 6, bitterness: 3, sweetness: 4, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://cdn.shopify.com/s/files/1/0512/6861/6345/files/collective-arts-brewing-hazy-pale-ale-non-alcoholic-beer_fe1bb401-b551-4b75-acfa-5d9d4992cffd.jpg?v=1758861646"
  },
  {
    id: "partake-peach-ginger",
    name: "Peach Gose",
    brand: "Partake Brewing",
    style: "Gose",
    country: "Canada",
    description: "Crisp, gently tart NA gose with natural peach, coriander and a touch of sea salt.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 5, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2023/07/can-of-partake-brewing-non-alcoholic-peach-gose.png"
  },

  // ── Big Drop Brewing ─────────────────────────────────────────────────────────
  {
    id: "big-drop-pine-trail",
    name: "Pine Trail Pale Ale",
    brand: "Big Drop Brewing",
    style: "Pale Ale",
    country: "UK",
    description: "Refreshing NA pale ale with citrus and piney hop character.",
    ratings: { hoppiness: 6, bitterness: 5, sweetness: 3, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://images.openfoodfacts.org/images/products/076/766/592/0059/front_en.21.400.jpg"
  },
  {
    id: "big-drop-galactic",
    name: "Galactic Milk Stout",
    brand: "Big Drop Brewing",
    style: "Milk Stout",
    country: "UK",
    description: "Rich NA milk stout with lactose sweetness, chocolate, and a creamy, smooth body.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 6, maltiness: 7, body: 7, carbonation: 3, roastiness: 6, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/076/755/073/0756/front_fr.9.400.jpg"
  },
  {
    id: "big-drop-paradiso",
    name: "Paradiso Citra IPA",
    brand: "Big Drop Brewing",
    style: "IPA",
    country: "UK",
    description: "Tropical and citrusy NA IPA with a smooth, lightly tart finish.",
    ratings: { hoppiness: 7, bitterness: 5, sweetness: 4, maltiness: 2, body: 4, carbonation: 7, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://www.bigdropbrew.com/wp-content/uploads/2018/12/citra-paradiso-compressed.png"
  },
  {
    id: "big-drop-cactus",
    name: "Ghost Ship Alcohol Free",
    brand: "Adnams",
    style: "Pale Ale",
    country: "UK",
    description: "Citra-hopped 0.5% pale ale with citrus, gooseberry, elderflower and a hint of rye spice.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://adnams.co.uk/cdn/shop/files/24-x-440ml-Ghost-Ship-Pale-Ale-Cans_-0.5_-abv-Adnams-PLC-92868586.png?v=1751593539"
  },
  {
    id: "big-drop-lager",
    name: "Lager",
    brand: "Big Drop Brewing",
    style: "Lager",
    country: "UK",
    description: "Clean NA craft lager with balanced malt and light hop bitterness.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/076/766/592/0073/front_en.15.400.jpg"
  },

  // ── Drop Bear Beer Co. ───────────────────────────────────────────────────────
  {
    id: "drop-bear-bonfire",
    name: "Bonfire Stout",
    brand: "Drop Bear Beer Co.",
    style: "Stout",
    country: "UK",
    description: "Warming NA stout with rich roasted malt, dark chocolate, and espresso notes.",
    ratings: { hoppiness: 3, bitterness: 5, sweetness: 4, maltiness: 7, body: 7, carbonation: 3, roastiness: 8, fruitiness: 2 },
    imageUrl: "https://drydrinker.com/cdn/shop/files/bonfire-stout.jpg?v=1761820109&width=2048"
  },
  {
    id: "drop-bear-tropical-ipa",
    name: "Tropical IPA",
    brand: "Drop Bear Beer Co.",
    style: "IPA",
    country: "UK",
    description: "Vibrant NA IPA with mango, passion fruit, and pineapple tropical hop character.",
    ratings: { hoppiness: 7, bitterness: 5, sweetness: 5, maltiness: 2, body: 4, carbonation: 7, roastiness: 1, fruitiness: 9 },
    imageUrl: "https://drydrinker.com/cdn/shop/files/Website1000pxTransparentProductImageTemplateAWARDS_17_944bbbb6-3028-4fb5-948f-739fe7554af1.jpg?v=1758114907&width=2048"
  },
  {
    id: "drop-bear-yuzu",
    name: "Yuzu Pale Ale",
    brand: "Drop Bear Beer Co.",
    style: "Pale Ale",
    country: "UK",
    description: "Bright NA pale ale with Japanese yuzu citrus fruit and floral hop notes.",
    ratings: { hoppiness: 5, bitterness: 4, sweetness: 4, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://images.openfoodfacts.org/images/products/074/511/423/4162/front_en.4.400.jpg"
  },
  {
    id: "drop-bear-session-ipa",
    name: "Chug",
    brand: "Mash Gang",
    style: "Session IPA",
    country: "UK",
    description: "0.5% hazy session IPA with Citra and El Dorado hops bursting with mango, passionfruit and grapefruit.",
    ratings: { hoppiness: 7, bitterness: 5, sweetness: 3, maltiness: 3, body: 4, carbonation: 5, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://mashgang.com/cdn/shop/files/1_1_2040x2040-7_af78bf82-207b-4061-acb0-aa07e9973a3b.png?v=1777662701"
  },

  // ── WellBeing Brewing ────────────────────────────────────────────────────────
  {
    id: "wellbeing-intentional-ipa",
    name: "Intentional IPA",
    brand: "WellBeing Brewing",
    style: "IPA",
    country: "USA",
    description: "Full-bodied NA IPA with grapefruit, pine, and a clean, satisfying hop finish.",
    ratings: { hoppiness: 7, bitterness: 7, sweetness: 2, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/intentional-IPA-non-alcoholic-beer-by-wellbeing.png"
  },
  {
    id: "wellbeing-victory-wheat",
    name: "Victory Wheat",
    brand: "WellBeing Brewing",
    style: "Wheat Beer",
    country: "USA",
    description: "Belgian-inspired NA wheat with orange peel and coriander for a light, refreshing sip.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/can-of-victory-wheat-non-alcoholic-beer-by-wellbeing.png"
  },
  {
    id: "wellbeing-coconut-lime-gose",
    name: "Lime Cucumber Gose",
    brand: "Urban South Brewery",
    style: "Gose",
    country: "USA",
    description: "Crisp, gently sour NA gose with kosher salt, key lime and fresh cucumber.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 3, maltiness: 2, body: 3, carbonation: 7, roastiness: 1, fruitiness: 6 },
    imageUrl: ""
  },
  {
    id: "wellbeing-sunshine-wheat",
    name: "Heavenly Body Golden Wheat",
    brand: "WellBeing Brewing",
    style: "Wheat Beer",
    country: "USA",
    description: "Dry, crisp NA American wheat with a light touch of Cascade hops for gentle citrus.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 3, maltiness: 4, body: 4, carbonation: 6, roastiness: 1, fruitiness: 3 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/heavenly-body-non-alcoholic-golden-wheat-beer-by-wellbeing.png"
  },
  {
    id: "wellbeing-abundance-amber",
    name: "Hellraiser Dark Amber",
    brand: "WellBeing Brewing",
    style: "Amber Ale",
    country: "USA",
    description: "Hop-forward NA dark amber with caramel malt depth, floral aroma and a spicy hop balance.",
    ratings: { hoppiness: 5, bitterness: 5, sweetness: 5, maltiness: 7, body: 6, carbonation: 5, roastiness: 4, fruitiness: 2 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/08/can-of-hellraiser-non-alcoholic-amber-ale-by-wellbeing.png"
  },

  // ── Nirvana Brewery ──────────────────────────────────────────────────────────
  {
    id: "nirvana-hoppy-pale",
    name: "Hoppy Pale Ale",
    brand: "Nirvana Brewery",
    style: "Pale Ale",
    country: "UK",
    description: "Light and aromatic NA pale ale with tropical and floral hop character.",
    ratings: { hoppiness: 6, bitterness: 5, sweetness: 3, maltiness: 3, body: 3, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://images.openfoodfacts.org/images/products/506/050/764/0289/front_en.3.400.jpg"
  },
  {
    id: "nirvana-dark-rich",
    name: "Dark & Rich Stout",
    brand: "Nirvana Brewery",
    style: "Stout",
    country: "UK",
    description: "Deep and complex NA stout with chocolate, coffee, and a velvety body.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 4, maltiness: 6, body: 7, carbonation: 3, roastiness: 8, fruitiness: 1 },
    imageUrl: "https://drydrinker.com/cdn/shop/files/1000px-Nirvana_Dark_Rich_Stout_-_Alcohol_Free_Stout_e3a333f5-564b-4d03-b652-01c38d60f631.png?v=1752232639&width=2048"
  },
  {
    id: "nirvana-sutra-ipa",
    name: "Sutra IPA",
    brand: "Nirvana Brewery",
    style: "IPA",
    country: "UK",
    description: "Aromatic NA IPA with tropical and floral hops and a refreshingly clean finish.",
    ratings: { hoppiness: 7, bitterness: 6, sweetness: 3, maltiness: 2, body: 3, carbonation: 6, roastiness: 1, fruitiness: 7 },
    imageUrl: "https://brewcavern.co.uk/wp-content/uploads/2019/12/nirvana_sutra.jpg"
  },
  {
    id: "nirvana-karma-citra",
    name: "Nirvana Helles",
    brand: "Nirvana Brewery",
    style: "Helles Lager",
    country: "UK",
    description: "An award-winning Bavarian-style Helles lager — golden, with soft bready malt, gentle cereal sweetness and a clean, low-bitterness finish.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 6, body: 5, carbonation: 6, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://nirvanabrewery.com/cdn/shop/files/1_82096553-3f9e-4a85-86f1-43f089149620.png?v=1769548211"
  },

  // ── Brooklyn Brewery ─────────────────────────────────────────────────────────
  {
    id: "brooklyn-special-effects",
    name: "Special Effects Hoppy Amber",
    brand: "Brooklyn Brewery",
    style: "Hoppy Amber",
    country: "USA",
    description: "Hoppy NA amber with caramel malt and bright West Coast-style bitterness.",
    ratings: { hoppiness: 6, bitterness: 6, sweetness: 4, maltiness: 5, body: 4, carbonation: 6, roastiness: 2, fruitiness: 4 },
    imageUrl: "https://images.openfoodfacts.org/images/products/003/061/304/0001/front_en.3.400.jpg"
  },

  // ── Belgian-style NA ─────────────────────────────────────────────────────────
  {
    id: "leffe-blonde-00",
    name: "Leffe Blonde 0.0%",
    brand: "Leffe",
    style: "Belgian Blonde",
    country: "Belgium",
    description: "NA version of Belgium's iconic abbey blonde with mild fruity sweetness and spice.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 5, maltiness: 4, body: 5, carbonation: 5, roastiness: 1, fruitiness: 5 },
    imageUrl: "https://www.beautifulbeers.co.uk/img/product/leffe-blond-alcohol-free-00-330ml-6002448-1600.webp"
  },
  {
    id: "hoegaarden-00",
    name: "Hoegaarden 0.0",
    brand: "Hoegaarden",
    style: "Witbier",
    country: "Belgium",
    description: "NA version of the original Belgian white beer with orange peel and coriander.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 6 },
    imageUrl: "https://images.openfoodfacts.org/images/products/541/022/823/1981/front_nl.3.400.jpg"
  },
  {
    id: "jupiler-00",
    name: "Jupiler 0.0",
    brand: "Jupiler",
    style: "Pilsner",
    country: "Belgium",
    description: "Clean NA Belgian pilsner with a refreshing, light character.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/541/022/827/4230/front_en.32.400.jpg"
  },

  // ── Japanese NA ──────────────────────────────────────────────────────────────
  {
    id: "suntory-all-free",
    name: "All-Free",
    brand: "Suntory",
    style: "Light Lager",
    country: "Japan",
    description: "Crisp Japanese NA beer with an ultra-clean, light lager character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://www.suntory.co.jp/products/pimg/CZVT_R1_20251209.jpg"
  },
  {
    id: "asahi-dry-zero",
    name: "Dry Zero",
    brand: "Asahi",
    style: "Light Lager",
    country: "Japan",
    description: "Light NA Japanese beer with Asahi's signature dry, crisp, clean character.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 1, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/490/423/002/9991/front_ja.7.400.jpg"
  },
  {
    id: "kirin-zero-ichi",
    name: "Zero Ichi",
    brand: "Kirin",
    style: "Light Lager",
    country: "Japan",
    description: "Refreshing NA Japanese beer with clean, balanced flavor and high carbonation.",
    ratings: { hoppiness: 2, bitterness: 2, sweetness: 2, maltiness: 2, body: 2, carbonation: 8, roastiness: 1, fruitiness: 2 },
    imageUrl: ""
  },

  // ── European International ───────────────────────────────────────────────────
  {
    id: "carlsberg-00",
    name: "Carlsberg 0.0",
    brand: "Carlsberg",
    style: "Lager",
    country: "Denmark",
    description: "NA Danish lager with crisp, clean, and balanced flavor.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 2, maltiness: 3, body: 2, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://images.openfoodfacts.org/images/products/410/101/001/0624/front_de.9.400.jpg"
  },
  {
    id: "peroni-libera",
    name: "Nastro Azzurro 0.0%",
    brand: "Peroni",
    style: "Lager",
    country: "Italy",
    description: "Light, crisp NA Italian premium lager with a clean finish and subtle sweetness.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 2, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 1 },
    imageUrl: "https://wisebartender.co.uk/cdn/shop/files/Peroni_Nastro_Azzurro_Alcohol_Free_Lager_Wise_Bartender.png?v=1761650357"
  },
  {
    id: "estrella-daura",
    name: "Daura Damm 0.0%",
    brand: "Estrella Damm",
    style: "Gluten-Free Lager",
    country: "Spain",
    description: "Award-winning gluten-free NA Spanish lager with clean malt and mild hops.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://sml-uncorked.com/cdn/shop/files/aed23968-4c35-40c9-aee6-011214cb3ec7_1200x1200.png?v=1749582376"
  },
  {
    id: "birra-moretti-zero",
    name: "Birra Moretti Zero",
    brand: "Birra Moretti",
    style: "Lager",
    country: "Italy",
    description: "Refreshing NA Italian lager with the smooth character of the original Moretti.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://images.openfoodfacts.org/images/products/800/689/062/8579/front_en.21.400.jpg"
  },

  // ── Premium UK NA ────────────────────────────────────────────────────────────
  {
    id: "lucky-saint",
    name: "Unfiltered Lager",
    brand: "Lucky Saint",
    style: "Unfiltered Lager",
    country: "UK",
    description: "Premium NA Bavarian lager, unfiltered for a fuller body and naturally hazy appearance.",
    ratings: { hoppiness: 3, bitterness: 4, sweetness: 3, maltiness: 5, body: 4, carbonation: 6, roastiness: 1, fruitiness: 3 },
    imageUrl: "https://images.openfoodfacts.org/images/products/506/062/116/0212/front_en.3.400.jpg"
  },
  {
    id: "freestar-premium",
    name: "Premium Lager",
    brand: "Freestar",
    style: "Lager",
    country: "UK",
    description: "Crisp NA British lager with clean malt and a satisfying refreshing finish.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 3, maltiness: 3, body: 3, carbonation: 7, roastiness: 1, fruitiness: 2 },
    imageUrl: "https://steadydrinker.com/wp-content/uploads/2019/12/freestar-nonalcoholic-beer-3-scaled.jpg"
  },
  {
    id: "innis-gunn-00",
    name: "Innis & Gunn 0.0",
    brand: "Innis & Gunn",
    style: "Amber Ale",
    country: "Scotland",
    description: "NA Scottish amber with subtle hints of vanilla and toffee from barrel-aging inspiration.",
    ratings: { hoppiness: 3, bitterness: 3, sweetness: 5, maltiness: 6, body: 5, carbonation: 5, roastiness: 2, fruitiness: 4 },
    imageUrl: "https://www.scottishrealales.com/cdn/shop/files/innis0_lager_1200x1200.jpg?v=1724428155"
  },

  // ── Sour / Gose Specialty ────────────────────────────────────────────────────
  {
    id: "untitled-art-florida-weisse",
    name: "Florida Weisse",
    brand: "Untitled Art",
    style: "Sour Wheat",
    country: "USA",
    description: "Fruited NA sour wheat beer with guava, passion fruit, and bright acidity.",
    ratings: { hoppiness: 1, bitterness: 2, sweetness: 5, maltiness: 2, body: 3, carbonation: 8, roastiness: 1, fruitiness: 9 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Florida-Weisse-Non-Alcoohlic-Beer-by-Untitled-Art.webp"
  },
  {
    id: "untitled-art-coconut-stout",
    name: "Chocolate Milk Stout",
    brand: "Untitled Art",
    style: "Stout",
    country: "USA",
    description: "Silky NA milk stout brewed with real chocolate and milk sugar, with gentle roast and a smooth, sweet finish.",
    ratings: { hoppiness: 2, bitterness: 3, sweetness: 7, maltiness: 6, body: 6, carbonation: 4, roastiness: 5, fruitiness: 1 },
    imageUrl: "https://nabeerclub.com/wp-content/uploads/2022/06/Chocolate-Milk-Stout-by-Untitled-Art-Non-Alcoholic-Beer.webp"
  },

  // ── Miscellaneous Craft NA ───────────────────────────────────────────────────
  {
    id: "wellbeing-cathedral",
    name: "Intrepid Traveler Coffee Cream Stout",
    brand: "WellBeing Brewing",
    style: "Coffee Cream Stout",
    country: "USA",
    description: "Dark, cream-textured NA coffee stout with roasted coffee, oats and a smooth finish.",
    ratings: { hoppiness: 2, bitterness: 4, sweetness: 6, maltiness: 7, body: 7, carbonation: 3, roastiness: 8, fruitiness: 1 },
    imageUrl: "https://www.totalwine.com/dynamic/x1000,sq/images/210809126/210809126-2-fr.png"
  },
  {
    id: "samuel-adams-just-the-haze",
    name: "Just the Haze",
    brand: "Samuel Adams",
    style: "Hazy IPA",
    country: "USA",
    description: "Juicy and tropical NA hazy IPA from America's most iconic craft brewery.",
    ratings: { hoppiness: 7, bitterness: 4, sweetness: 4, maltiness: 3, body: 4, carbonation: 6, roastiness: 1, fruitiness: 8 },
    imageUrl: "https://images.openfoodfacts.org/images/products/008/769/201/1897/front_en.8.400.jpg"
  }
];


// =============================================================================
// BEER CLUSTERS — groups of alcoholic beers with similar flavor profiles.
// Each cluster has a popularityTier (1=casual, 2=craft, 3=enthusiast) that
// controls which questions appear early in the quiz.
// =============================================================================
const BEER_CLUSTERS = [
  // ── Tier 1: Casual Drinker Familiar ────────────────────────────────────────
  {
    id: 'american-macro-lagers',
    name: 'American Macro Lagers',
    popularityTier: 1,
    representativeIds: ['budweiser', 'coors-light', 'miller-lite'],
    description: 'Light, crisp, and refreshing — the most widely drunk beers in America.'
  },
  {
    id: 'mexican-lagers',
    name: 'Mexican Lagers',
    popularityTier: 1,
    representativeIds: ['corona-extra', 'modelo-especial', 'pacifico'],
    description: 'Crisp, clean Mexican lagers — the go-to beers for tacos, beach days, and cookouts.'
  },
  {
    id: 'european-lagers',
    name: 'European Premium Lagers',
    popularityTier: 1,
    representativeIds: ['heineken', 'stella-artois'],
    description: 'Smooth, slightly bitter European lagers that feel a step above American macro brands.'
  },
  {
    id: 'wheat-wit-beers',
    name: 'Wheat & Wit Beers',
    popularityTier: 1,
    representativeIds: ['blue-moon', 'hoegaarden', 'allagash-white'],
    description: 'Hazy, light wheat beers with citrus and spice — easy-drinking and refreshing.'
  },
  {
    id: 'approachable-craft',
    name: 'Light Craft Ales',
    popularityTier: 1,
    representativeIds: ['kona-big-wave', 'goose-island-312', 'bells-oberon'],
    description: 'Easygoing craft ales that bridge the gap between mainstream lagers and bold craft beer.'
  },
  {
    id: 'classic-american-ipas',
    name: 'Classic American IPAs',
    popularityTier: 1,
    representativeIds: ['lagunitas-ipa', 'bells-two-hearted', 'goose-island-ipa'],
    description: 'Bold, citrusy American IPAs — the style that defined the craft beer revolution.'
  },
  {
    id: 'amber-malt-lagers',
    name: 'Amber Lagers & Ales',
    popularityTier: 1,
    representativeIds: ['samuel-adams-boston-lager', 'fat-tire', 'dos-equis-amber'],
    description: 'Malty, caramel-tinged amber beers — fuller-bodied than lagers but approachable for all drinkers.'
  },
  {
    id: 'guinness-style-stouts',
    name: 'Dry Roasty Stouts',
    popularityTier: 1,
    representativeIds: ['guinness-draught', 'deschutes-obsidian'],
    description: 'Dark, roasty stouts with coffee and dark chocolate character — iconic and unmistakable.'
  },
  // ── Tier 2: Craft Beer Familiar ─────────────────────────────────────────────
  {
    id: 'piney-west-coast-ipas',
    name: 'Piney & Resinous West Coast IPAs',
    popularityTier: 2,
    representativeIds: ['stone-ipa', 'russian-river-pliny', 'stone-enjoy-by'],
    description: 'Intensely bitter West Coast IPAs defined by pine resin, cannabis-like dankness, and a bone-dry finish.'
  },
  {
    id: 'citrusy-west-coast-ipas',
    name: 'Citrusy West Coast IPAs',
    popularityTier: 2,
    representativeIds: ['ballast-point-sculpin', 'sierra-nevada-torpedo', 'bear-republic-racer5'],
    description: 'Bright, citrus-forward West Coast IPAs with grapefruit, orange peel, and assertive but clean bitterness.'
  },
  {
    id: 'neipa-classics',
    name: 'Cult New England IPAs',
    popularityTier: 2,
    representativeIds: ['alchemist-heady-topper', 'tree-house-julius', 'trillium-congress-st'],
    description: 'World-famous NEIPAs bursting with tropical fruit and citrus juice — unfiltered haze, zero harsh bitterness.'
  },
  {
    id: 'light-hazy-ipas',
    name: 'Approachable Hazy IPAs',
    popularityTier: 2,
    representativeIds: ['voodoo-ranger-juicy-haze', 'other-half-all-green', 'dogfish-slightly-mighty'],
    description: 'Easy-drinking hazy IPAs with tropical fruit and soft bitterness — widely available and crowd-pleasing.'
  },
  {
    id: 'session-ipas',
    name: 'Session IPAs',
    popularityTier: 2,
    representativeIds: ['founders-all-day', 'firestone-easy-jack', 'oskar-blues-pinner'],
    description: 'Hop-forward but low-ABV — all the IPA character you love, in a beer you can drink all afternoon.'
  },
  {
    id: 'american-pale-ales',
    name: 'American Pale Ales',
    popularityTier: 2,
    representativeIds: ['sierra-nevada-pale', 'oskar-blues-dales', 'deschutes-mirror-pond'],
    description: 'The original American craft style — balanced, citrusy, and hoppy without going overboard.'
  },
  {
    id: 'craft-pilsners',
    name: 'Craft & European Pilsners',
    popularityTier: 2,
    representativeIds: ['pilsner-urquell', 'bitburger', 'victory-prima-pils'],
    description: 'Crisp, clean lagers with sharp noble hop bitterness — the tradition that defined German and Czech brewing.'
  },
  {
    id: 'dark-amber-lagers',
    name: 'Dark Amber Lagers',
    popularityTier: 2,
    representativeIds: ['negra-modelo', 'shiner-bock', 'alaskan-amber'],
    description: 'Smooth, malt-forward dark lagers with caramel sweetness and a hint of roast.'
  },
  {
    id: 'bavarian-hefeweizens',
    name: 'Bavarian Hefeweizens',
    popularityTier: 2,
    representativeIds: ['paulaner-hefe', 'weihenstephaner-hefe', 'erdinger-hefe'],
    description: 'Classic German wheat beers with unmistakable banana and clove character from traditional Bavarian yeast.'
  },
  {
    id: 'creamy-dark-stouts',
    name: 'Creamy & Sweet Stouts',
    popularityTier: 2,
    representativeIds: ['left-hand-milk-stout', 'youngs-double-chocolate', 'samuel-smiths-oatmeal'],
    description: 'Rich, smooth stouts with oatmeal creaminess, chocolate, or lactose sweetness — like liquid dessert.'
  },
  {
    id: 'american-porters',
    name: 'American Porters',
    popularityTier: 2,
    representativeIds: ['deschutes-black-butte', 'founders-porter', 'anchor-porter'],
    description: 'Dark, roasty porters with chocolate and coffee notes — less intense than stouts but packed with character.'
  },
  {
    id: 'english-craft-ales',
    name: 'English & California Common Ales',
    popularityTier: 2,
    representativeIds: ['anchor-steam', 'goose-island-honkers'],
    description: 'Toasty, malt-forward ales with earthy hop character — the kind of beers you find in a proper pub.'
  },
  // ── Tier 3: Enthusiast Familiar ──────────────────────────────────────────────
  {
    id: 'imperial-stouts',
    name: 'Imperial Stouts',
    popularityTier: 3,
    representativeIds: ['founders-imperial-stout', 'oskar-blues-ten-fidy', 'north-coast-old-rasputin'],
    description: 'Massive, high-ABV stouts with intense espresso, dark chocolate, and warming alcohol.'
  },
  {
    id: 'light-belgian-ales',
    name: 'Belgian Blonde & Farmhouse Ales',
    popularityTier: 3,
    representativeIds: ['leffe-blonde', 'goose-island-sofie', 'orval'],
    description: 'Fruity, spicy Belgian ales driven by distinctive yeast character — more interesting than they look.'
  },
  {
    id: 'belgian-strong-ales',
    name: 'Belgian Strong Ales & Trappist Beers',
    popularityTier: 3,
    representativeIds: ['duvel', 'chimay-blue', 'delirium-tremens'],
    description: 'Deceptively strong Belgian ales with complex fruit, spice, and warming alcohol — brewed by monks and world-class breweries.'
  },
  {
    id: 'fruited-sours',
    name: 'Fruited Sours & Goses',
    popularityTier: 3,
    representativeIds: ['lindemans-framboise', 'anderson-valley-gose', 'dogfish-festina-peche'],
    description: 'Tart, refreshing beers ranging from sweet fruit lambics to salty goses — all with that signature sour pucker.'
  },
  {
    id: 'complex-sours',
    name: 'Complex Flemish Sour Ales',
    popularityTier: 3,
    representativeIds: ['rodenbach-grand-cru', 'new-belgium-la-folie'],
    description: 'Oak-aged Flemish ales with wine-like acidity, dark fruit, and deep complexity — the most sophisticated sours in the world.'
  },
];

// Convenience export — both lists together
const BEER_DATABASE = {
  alcoholic: ALCOHOLIC_BEERS,
  nonAlcoholic: NA_BEERS,
  clusters: BEER_CLUSTERS
};

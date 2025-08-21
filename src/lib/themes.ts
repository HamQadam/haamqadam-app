// src/lib/themes.ts

export interface Theme {
    id: string; // Must match the data-theme attribute in globals.css
    nameKey: string; // Translation key for the theme's name
    descriptionKey: string; // Translation key for the theme's description
    category: 'core' | 'creative' | 'mood' | 'narrative' | 'cinematic' | 'gaming' | 'sports' | 'historical' | 'artistic';
}

export const themes: Theme[] = [
    // --- Core Themes ---
    { id: 'light', nameKey: 'themes.light.name', descriptionKey: 'themes.light.description', category: 'core' },
    { id: 'dark', nameKey: 'themes.dark.name', descriptionKey: 'themes.dark.description', category: 'core' },
    { id: 'monochrome', nameKey: 'themes.monochrome.name', descriptionKey: 'themes.monochrome.description', category: 'core' },
    { id: 'corporate', nameKey: 'themes.corporate.name', descriptionKey: 'themes.corporate.description', category: 'core' },
    { id: 'slate', nameKey: 'themes.slate.name', descriptionKey: 'themes.slate.description', category: 'core' },

    // --- Creative & Abstract Themes ---
    { id: 'cyberpunk', nameKey: 'themes.cyberpunk.name', descriptionKey: 'themes.cyberpunk.description', category: 'creative' },
    { id: 'solarized', nameKey: 'themes.solarized.name', descriptionKey: 'themes.solarized.description', category: 'creative' },
    { id: 'retro-wave', nameKey: 'themes.retroWave.name', descriptionKey: 'themes.retroWave.description', category: 'creative' },
    { id: 'cotton-candy', nameKey: 'themes.cottonCandy.name', descriptionKey: 'themes.cottonCandy.description', category: 'creative' },
    { id: 'nebula', nameKey: 'themes.nebula.name', descriptionKey: 'themes.nebula.description', category: 'creative' },
    { id: 'radioactive', nameKey: 'themes.radioactive.name', descriptionKey: 'themes.radioactive.description', category: 'creative' },
    { id: 'candy', nameKey: 'themes.candy.name', descriptionKey: 'themes.candy.description', category: 'creative' },
    { id: 'vinyl', nameKey: 'themes.vinyl.name', descriptionKey: 'themes.vinyl.description', category: 'creative' },

    // --- Mood & Nature Themes ---
    { id: 'forest', nameKey: 'themes.forest.name', descriptionKey: 'themes.forest.description', category: 'mood' },
    { id: 'oceanic', nameKey: 'themes.oceanic.name', descriptionKey: 'themes.oceanic.description', category: 'mood' },
    { id: 'desert', nameKey: 'themes.desert.name', descriptionKey: 'themes.desert.description', category: 'mood' },
    { id: 'lavender', nameKey: 'themes.lavender.name', descriptionKey: 'themes.lavender.description', category: 'mood' },
    { id: 'autumn', nameKey: 'themes.autumn.name', descriptionKey: 'themes.autumn.description', category: 'mood' },
    { id: 'winter', nameKey: 'themes.winter.name', descriptionKey: 'themes.winter.description', category: 'mood' },
    { id: 'volcano', nameKey: 'themes.volcano.name', descriptionKey: 'themes.volcano.description', category: 'mood' },
    { id: 'rose-gold', nameKey: 'themes.roseGold.name', descriptionKey: 'themes.roseGold.description', category: 'mood' },
    { id: 'deep-sea', nameKey: 'themes.deepSea.name', descriptionKey: 'themes.deepSea.description', category: 'mood' },
    { id: 'sunset', nameKey: 'themes.sunset.name', descriptionKey: 'themes.sunset.description', category: 'mood' },
    { id: 'matcha', nameKey: 'themes.matcha.name', descriptionKey: 'themes.matcha.description', category: 'mood' },
    { id: 'ghost', nameKey: 'themes.ghost.name', descriptionKey: 'themes.ghost.description', category: 'mood' },
    { id: 'coffee', nameKey: 'themes.coffee.name', descriptionKey: 'themes.coffee.description', category: 'mood' },
    { id: 'strawberry', nameKey: 'themes.strawberry.name', descriptionKey: 'themes.strawberry.description', category: 'mood' },
    { id: 'spooky', nameKey: 'themes.spooky.name', descriptionKey: 'themes.spooky.description', category: 'mood' },
    { id: 'festive', nameKey: 'themes.festive.name', descriptionKey: 'themes.festive.description', category: 'mood' },
    { id: 'clay', nameKey: 'themes.clay.name', descriptionKey: 'themes.clay.description', category: 'mood' },
    { id: 'jungle', nameKey: 'themes.jungle.name', descriptionKey: 'themes.jungle.description', category: 'mood' },
    { id: 'arctic-night', nameKey: 'themes.arcticNight.name', descriptionKey: 'themes.arcticNight.description', category: 'mood' },
    { id: 'sakura', nameKey: 'themes.sakura.name', descriptionKey: 'themes.sakura.description', category: 'mood' },
    { id: 'honeycomb', nameKey: 'themes.honeycomb.name', descriptionKey: 'themes.honeycomb.description', category: 'mood' },
    { id: 'redwood', nameKey: 'themes.redwood.name', descriptionKey: 'themes.redwood.description', category: 'mood' },
    { id: 'blueberry', nameKey: 'themes.blueberry.name', descriptionKey: 'themes.blueberry.description', category: 'mood' },
    { id: 'mint-choco', nameKey: 'themes.mintChoco.name', descriptionKey: 'themes.mintChoco.description', category: 'mood' },
    { id: 'peachy', nameKey: 'themes.peachy.name', descriptionKey: 'themes.peachy.description', category: 'mood' },
    { id: 'lilac', nameKey: 'themes.lilac.name', descriptionKey: 'themes.lilac.description', category: 'mood' },
    { id: 'emerald', nameKey: 'themes.emerald.name', descriptionKey: 'themes.emerald.description', category: 'mood' },
    { id: 'nautical', nameKey: 'themes.nautical.name', descriptionKey: 'themes.nautical.description', category: 'mood' },
    { id: 'tropical', nameKey: 'themes.tropical.name', descriptionKey: 'themes.tropical.description', category: 'mood' },
    { id: 'concrete', nameKey: 'themes.concrete.name', descriptionKey: 'themes.concrete.description', category: 'mood' },

    // --- Artistic & Stylistic Themes ---
    { id: 'graphite', nameKey: 'themes.graphite.name', descriptionKey: 'themes.graphite.description', category: 'artistic' },
    { id: 'marble', nameKey: 'themes.marble.name', descriptionKey: 'themes.marble.description', category: 'artistic' },
    { id: 'sepia', nameKey: 'themes.sepia.name', descriptionKey: 'themes.sepia.description', category: 'artistic' },
    { id: 'retro', nameKey: 'themes.retro.name', descriptionKey: 'themes.retro.description', category: 'artistic' },
    { id: 'pastel', nameKey: 'themes.pastel.name', descriptionKey: 'themes.pastel.description', category: 'artistic' },
    { id: 'art-deco', nameKey: 'themes.artDeco.name', descriptionKey: 'themes.artDeco.description', category: 'artistic' },
    { id: 'impressionism', nameKey: 'themes.impressionism.name', descriptionKey: 'themes.impressionism.description', category: 'artistic' },
    { id: 'psychedelic', nameKey: 'themes.psychedelic.name', descriptionKey: 'themes.psychedelic.description', category: 'artistic' },
    { id: 'brutalism', nameKey: 'themes.brutalism.name', descriptionKey: 'themes.brutalism.description', category: 'artistic' },
    { id: 'pop-art', nameKey: 'themes.popArt.name', descriptionKey: 'themes.popArt.description', category: 'artistic' },
    { id: 'minimalist-zen', nameKey: 'themes.minimalistZen.name', descriptionKey: 'themes.minimalistZen.description', category: 'artistic' },

    // --- Historical & Cultural Themes ---
    { id: 'islamic-golden-age', nameKey: 'themes.islamicGoldenAge.name', descriptionKey: 'themes.islamicGoldenAge.description', category: 'historical' },
    { id: 'crusades', nameKey: 'themes.crusades.name', descriptionKey: 'themes.crusades.description', category: 'historical' },
    { id: 'greek-mythology', nameKey: 'themes.greekMythology.name', descriptionKey: 'themes.greekMythology.description', category: 'historical' },
    { id: 'ancient-egypt', nameKey: 'themes.ancientEgypt.name', descriptionKey: 'themes.ancientEgypt.description', category: 'historical' },
    { id: 'viking-age', nameKey: 'themes.vikingAge.name', descriptionKey: 'themes.vikingAge.description', category: 'historical' },
    { id: 'feudal-japan', nameKey: 'themes.feudalJapan.name', descriptionKey: 'themes.feudalJapan.description', category: 'historical' },
    { id: 'roman-empire', nameKey: 'themes.romanEmpire.name', descriptionKey: 'themes.romanEmpire.description', category: 'historical' },
    { id: 'manuscript', nameKey: 'themes.manuscript.name', descriptionKey: 'themes.manuscript.description', category: 'historical' },

    // --- Narrative Themes ---
    { id: 'steampunk', nameKey: 'themes.steampunk.name', descriptionKey: 'themes.steampunk.description', category: 'narrative' },
    { id: 'vampire', nameKey: 'themes.vampire.name', descriptionKey: 'themes.vampire.description', category: 'narrative' },
    { id: 'sherlock-holmes', nameKey: 'themes.sherlockHolmes.name', descriptionKey: 'themes.sherlockHolmes.description', category: 'narrative' },
    { id: 'cosmic-horror', nameKey: 'themes.cosmicHorror.name', descriptionKey: 'themes.cosmicHorror.description', category: 'narrative' },
    { id: 'post-apocalyptic', nameKey: 'themes.postApocalyptic.name', descriptionKey: 'themes.postApocalyptic.description', category: 'narrative' },
    { id: 'fairy-tale', nameKey: 'themes.fairyTale.name', descriptionKey: 'themes.fairyTale.description', category: 'narrative' },
    { id: 'steampunk-inventor', nameKey: 'themes.steampunkInventor.name', descriptionKey: 'themes.steampunkInventor.description', category: 'narrative' },
    { id: 'pirate-cove', nameKey: 'themes.pirateCove.name', descriptionKey: 'themes.pirateCove.description', category: 'narrative' },
    { id: 'wild-west', nameKey: 'themes.wildWest.name', descriptionKey: 'themes.wildWest.description', category: 'narrative' },
    { id: 'atlantis', nameKey: 'themes.atlantis.name', descriptionKey: 'themes.atlantis.description', category: 'narrative' },
    { id: 'king-arthur', nameKey: 'themes.kingArthur.name', descriptionKey: 'themes.kingArthur.description', category: 'narrative' },

    // --- Cinematic Themes ---
    { id: 'peaky-blinders', nameKey: 'themes.peakyBlinders.name', descriptionKey: 'themes.peakyBlinders.description', category: 'cinematic' },
    { id: 'jedi-order', nameKey: 'themes.jediOrder.name', descriptionKey: 'themes.jediOrder.description', category: 'cinematic' },
    { id: 'sith-empire', nameKey: 'themes.sithEmpire.name', descriptionKey: 'themes.sithEmpire.description', category: 'cinematic' },
    { id: 'interstellar', nameKey: 'themes.interstellar.name', descriptionKey: 'themes.interstellar.description', category: 'cinematic' },
    { id: 'blade-runner', nameKey: 'themes.bladeRunner.name', descriptionKey: 'themes.bladeRunner.description', category: 'cinematic' },
    { id: 'dune-arrakis', nameKey: 'themes.duneArrakis.name', descriptionKey: 'themes.duneArrakis.description', category: 'cinematic' },
    { id: 'noir', nameKey: 'themes.noir.name', descriptionKey: 'themes.noir.description', category: 'cinematic' },
    { id: 'film-noir', nameKey: 'themes.filmNoir.name', descriptionKey: 'themes.filmNoir.description', category: 'cinematic' },
    { id: 'mad-max', nameKey: 'themes.madMax.name', descriptionKey: 'themes.madMax.description', category: 'cinematic' },
    { id: 'great-gatsby', nameKey: 'themes.greatGatsby.name', descriptionKey: 'themes.greatGatsby.description', category: 'cinematic' },

    // --- Gaming Themes ---
    { id: 'matrix', nameKey: 'themes.matrix.name', descriptionKey: 'themes.matrix.description', category: 'gaming' },
    { id: '8bit', nameKey: 'themes.eightBit.name', descriptionKey: 'themes.eightBit.description', category: 'gaming' },
    { id: 'gta-vice-city', nameKey: 'themes.gtaViceCity.name', descriptionKey: 'themes.gtaViceCity.description', category: 'gaming' },
    { id: 'red-dead', nameKey: 'themes.redDead.name', descriptionKey: 'themes.redDead.description', category: 'gaming' },
    { id: 'witcher-3', nameKey: 'themes.witcher3.name', descriptionKey: 'themes.witcher3.description', category: 'gaming' },
    { id: 'elden-ring', nameKey: 'themes.eldenRing.name', descriptionKey: 'themes.eldenRing.description', category: 'gaming' },
    { id: 'zelda-hyrule', nameKey: 'themes.zeldaHyrule.name', descriptionKey: 'themes.zeldaHyrule.description', category: 'gaming' },
    { id: 'gta-san-andreas', nameKey: 'themes.gtaSanAndreas.name', descriptionKey: 'themes.gtaSanAndreas.description', category: 'gaming' },

    // --- Sports Themes ---
    { id: 'juventus', nameKey: 'themes.juventus.name', descriptionKey: 'themes.juventus.description', category: 'sports' },
    { id: 'barcelona', nameKey: 'themes.barcelona.name', descriptionKey: 'themes.barcelona.description', category: 'sports' },
    { id: 'real-madrid', nameKey: 'themes.realMadrid.name', descriptionKey: 'themes.realMadrid.description', category: 'sports' },
    { id: 'liverpool-fc', nameKey: 'themes.liverpoolFc.name', descriptionKey: 'themes.liverpoolFc.description', category: 'sports' },
    { id: 'man-city', nameKey: 'themes.manCity.name', descriptionKey: 'themes.manCity.description', category: 'sports' },
];
// The three young flyers you can play, the kite each one flies (drawn by shape), and their starting decks.

export const HEROES = [
  {
    id: 'mika', name: 'MIKA', kite: 'Sunburst Box', kiteShape: 'box', hp: 80,
    colors: { shirt: '#ff5d8f', hair: '#3b1f0e', skin: '#f2b48a', kite: '#ffd23f', kite2: '#ff5d8f', tail: '#3a86ff' },
    blurb: 'Box-kite brawler. Pulls the string tight and cuts on the big gust.',
    starter: ['line-slash', 'line-slash', 'line-slash', 'line-slash', 'brace', 'brace', 'brace', 'snip', 'east-lash', 'updraft-hop'],
  },
  {
    id: 'tavi', name: 'TAVI', kite: 'Swift Delta', kiteShape: 'delta', hp: 72,
    colors: { shirt: '#3a86ff', hair: '#1b1b3a', skin: '#c68642', kite: '#2ec4b6', kite2: '#ffbe0b', tail: '#ff006e' },
    blurb: 'Delta-kite racer. Many quick hits, more cards, and the wind turned your way.',
    starter: ['delta-jab', 'delta-jab', 'delta-jab', 'delta-jab', 'brace', 'brace', 'brace', 'snip', 'tailwind-step', 'west-whip'],
  },
  {
    id: 'nell', name: 'NELL', kite: 'Silk Serpent', kiteShape: 'serpent', hp: 86,
    colors: { shirt: '#9b5de5', hair: '#e76f51', skin: '#ffd7ba', kite: '#f15bb5', kite2: '#00bbf9', tail: '#fee440' },
    blurb: 'Serpent-kite trickster. Tangles rivals, coils up in Guard, then cuts them all.',
    starter: ['line-slash', 'line-slash', 'line-slash', 'silk-whip', 'silk-whip', 'serpent-coil', 'serpent-coil', 'brace', 'snip', 'clean-cut'],
  },
];

export const HERO_BY_ID = Object.fromEntries(HEROES.map((h) => [h.id, h]));

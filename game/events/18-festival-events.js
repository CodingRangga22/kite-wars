// 18 festival events: a scene, a question, and 2–3 choices that each say exactly what they do.
// Each choice runs against a small run API: gold, hurt, heal, maxHp, addCard, randomCard, upgradeRandom, trimStarter, charm.

const ev = (id, title, motif, text, options) => ({ id, title, motif, text, options });
const opt = (label, outcome, run) => ({ label, outcome, run });

export const EVENTS = [
  ev('tangled-stall', 'The Tangled Stall', 'knot', 'A stall-keeper is buried in knotted line. "Help me out and take a spool!"', [
    opt('Untangle it', 'Lose 6 HP · gain Reel and Cut', (a) => { a.hurt(6); a.addCard('reel-and-cut'); }),
    opt('Buy a spool', 'Pay 30 gold · gain Spool Up+', (a) => { a.gold(-30); a.addCard('spool-up', true); }),
    opt('Walk on', 'Nothing happens', () => {}),
  ]),
  ev('grandma-kites', "Grandma Wen's Kite Shed", 'box', 'Rows of hand-made kites. Grandma Wen offers to retie your frame.', [
    opt('Let her retie it', 'Upgrade 2 random cards', (a) => a.upgradeRandom(2)),
    opt('Ask for a story', 'Heal 12 HP', (a) => a.heal(12)),
  ]),
  ev('dumpling-cart', 'The Dumpling Cart', 'bun', 'Steam, sesame and a queue of hungry flyers.', [
    opt('Eat your fill', 'Pay 25 gold · heal 22 HP', (a) => { a.gold(-25); a.heal(22); }),
    opt('Take one for later', 'Gain Honey Bun', (a) => a.addCard('honey-bun')),
  ]),
  ev('wind-oracle', 'The Wind Oracle', 'eye', 'A child with a pinwheel reads the sky. "The east wind likes you."', [
    opt('Listen closely', 'Gain Call the East+', (a) => a.addCard('call-east', true)),
    opt('Trade a secret', 'Lose 5 Max HP · gain a random rare card', (a) => { a.maxHp(-5); a.randomCard('rare'); }),
  ]),
  ev('ribbon-contest', 'Ribbon-Tail Contest', 'ribbon', 'Longest tail wins a prize. Yours is… short.', [
    opt('Enter anyway', 'Lose 8 HP · gain 70 gold', (a) => { a.hurt(8); a.gold(70); }),
    opt('Cheer the others', 'Heal 8 HP', (a) => a.heal(8)),
  ]),
  ev('lost-spool', 'A Lost Spool', 'spool', 'A golden spool rolls to your feet. Someone is shouting far away.', [
    opt('Return it', 'Gain a random charm', (a) => a.charm()),
    opt('Keep it', 'Gain 55 gold · lose 4 Max HP', (a) => { a.gold(55); a.maxHp(-4); }),
  ]),
  ev('glass-grinder', 'The Glass Grinder', 'glass', 'An old champion coats fighting line in crushed glass. "Dangerous. Sharp."', [
    opt('Coat your line', 'Lose 7 HP · gain Glass String+', (a) => { a.hurt(7); a.addCard('glass-string', true); }),
    opt('Trim your kit', 'Remove a starter card', (a) => a.trimStarter()),
  ]),
  ev('drum-parade', 'Drum Parade', 'drum', 'The parade sweeps you up. Drums! Dancers! Confetti!', [
    opt('Dance along', 'Gain 3 Max HP · heal 6', (a) => { a.maxHp(3); a.heal(6); }),
    opt('Beat a drum', 'Gain Festival Drum · lose 10 HP', (a) => { a.hurt(10); a.addCard('festival-drum'); }),
  ]),
  ev('sky-photographer', 'The Sky Photographer', 'sun', '"Hold that pose!" A camera flashes. A crowd gathers to watch you fly.', [
    opt('Show off a dive', 'Gain 40 gold', (a) => a.gold(40)),
    opt('Teach the crowd', 'Upgrade 1 random card · heal 5', (a) => { a.upgradeRandom(1); a.heal(5); }),
  ]),
  ev('rival-truce', 'A Rival Truce', 'fist', 'A rival flyer offers a handshake… and a trade.', [
    opt('Trade cards', 'Remove a starter card · gain a random card', (a) => { a.trimStarter(); a.randomCard('uncommon'); }),
    opt('Refuse', 'Gain Tug of War', (a) => a.addCard('tug-of-war')),
  ]),
  ev('cloud-watchers', 'Cloud Watchers', 'cloud', 'Families lie on blankets naming clouds. One looks like a dragon.', [
    opt('Join them', 'Heal 15 HP', (a) => a.heal(15)),
    opt('Study the dragon', 'Gain Dragon Tail', (a) => a.addCard('dragon-tail')),
  ]),
  ev('fortune-crane', 'The Fortune Crane', 'bird', 'A folded paper crane holds a fortune: "Fly against the wind."', [
    opt('Unfold it', 'Gain a random charm · lose 8 HP', (a) => { a.charm(); a.hurt(8); }),
    opt('Keep it folded', 'Gain 30 gold', (a) => a.gold(30)),
  ]),
  ev('lion-dance', 'The Paper Lion Dance', 'drum', 'Drums thunder as a paper lion weaves through the crowd toward you.', [
    opt('Dance along', 'Lose 5 HP · gain Festival Drum', (a) => { a.hurt(5); a.addCard('festival-drum'); }),
    opt('Toss a coin in its mouth', 'Pay 15 gold · upgrade 1 random card', (a) => { a.gold(-15); a.upgradeRandom(1); }),
    opt('Clap from the side', 'Heal 8 HP', (a) => a.heal(8)),
  ]),
  ev('patch-booth', 'The Patch Booth', 'spool', 'A booth of needles and silk. "Any sail can be made lighter."', [
    opt('Lighten your deck', 'Pay 20 gold · remove a starter card', (a) => { a.gold(-20); a.trimStarter(); }),
    opt('Reinforce the frame', '+6 Max HP', (a) => a.maxHp(6)),
  ]),
  ev('kite-race', 'The Under-12 Kite Race', 'bird', 'Little flyers line up and beg you to race them.', [
    opt('Race hard', 'Lose 6 HP · gain 45 gold', (a) => { a.hurt(6); a.gold(45); }),
    opt('Let them win', 'Gain a random uncommon card', (a) => a.randomCard('uncommon')),
  ]),
  ev('storm-shelter', 'The Storm Shelter', 'cloud', 'Rain sweeps the hill. Flyers huddle under a striped tarp.', [
    opt('Wait it out', 'Heal 14 HP', (a) => a.heal(14)),
    opt('Fly in the storm', 'Lose 10 HP · upgrade 2 random cards', (a) => { a.hurt(10); a.upgradeRandom(2); }),
  ]),
  ev('glass-line-seller', 'The Glass-Line Seller', 'glass', 'Sparkling line coated in crushed glass, sold by the arm-length.', [
    opt('Buy an arm-length', 'Pay 40 gold · gain Glass-Coated Line', (a) => { a.gold(-40); a.addCard('glass-coated-line'); }),
    opt('Ask for an offcut', 'Gain Clean Cut', (a) => a.addCard('clean-cut')),
    opt('Move along', 'Nothing happens', () => {}),
  ]),
  ev('wish-kites', 'The Wish Kites', 'star', 'At dusk, flyers send up tiny kites with wishes written on them.', [
    opt('Wish for strength', 'Gain a random rare card · lose 7 HP', (a) => { a.randomCard('rare'); a.hurt(7); }),
    opt('Wish for luck', 'Gain a random charm · pay 30 gold', (a) => { a.gold(-30); a.charm(); }),
  ]),
];

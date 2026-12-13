# kite-wars

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/CodingRangga22/kite-wars/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/CodingRangga22/kite-wars/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**KITE WARS** is a sunny kite-fighting roguelike deckbuilder. Climb a festival over 3 acts × 15 rooms and beat the three Champions' great kites.

- **WIND**: a forecast shows NOW · NEXT · THEN. Cards flown with the wind hit harder, and foes riding it do too.
- **STRING TENSION** (0–10): most cards pull it up, and CUT cards spend it all for a burst. Past 10, your string snaps.
- Every fight shows a live **PLAN** line, a three-turn intent forecast for each foe, and an End Turn button that previews the damage you'll take.
- 3 flyers to pick (MIKA's box kite, TAVI's swift delta, NELL's silk serpent), each with 20 cards of their own.
- 100 cards (200 forms), 30 charms, 24 foes, 6 elites, 3 two-phase bosses, 18 events, plus a shop, a picnic rest, a patch-tent forge and a Codex.
- All art is vector-drawn in code. Sound effects and festival music are synthesized with WebAudio. No libraries and no network.

Keys: `1–9` play a card · `Tab`/`←→` pick a target · `E` end turn · `C` codex · `D` deck · `N` mute · `Esc` back.

## Run it

```sh
node serve.ts            # then open http://localhost:8080
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>

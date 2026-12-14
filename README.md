# makefun-fishing-game

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/dreamfieldddd/makefun-fishing-game/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/dreamfieldddd/makefun-fishing-game/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

**Lanterntide — one evening on the pier.** A complete fishing game in one self-contained HTML file: charge a cast into deep, rich water, tell a teasing nibble from a real bite, then play the fish against its runs without snapping the line. Sell the catch, upgrade your rod, line, lure and lantern at Marta's dockside stall, chase five quests — and try to land **The Mooncarp**, a 420-coin legend, before the lanterns go out at midnight.

![Charging a cast at dusk](screenshots/1-cast.jpg)
![The bobber dips — hook it](screenshots/2-bite.jpg)
![Fighting a gilded sturgeon](screenshots/3-fight.jpg)
![The Mooncarp, landed](screenshots/4-mooncarp.jpg)

## Run it

```sh
node main.ts        # stages game/ + screenshots/ and writes dossier.json
# then open game/index.html in a desktop browser — no build step, no network
```

Add `?seed=YOURSEED` to replay the same evening.

## How to play

- **Cast** — hold `Space` (or the mouse) to charge, release to throw. Farther casts land in deeper water: the shallows, the shelf, deep water, and the moon trench, where the rarest fish cruise. `←`/`→` nudges your stance.
- **Hook** — fish shadows gather under your bobber. Nibbles only tease; strike when the bobber dips under and the **!** flashes. Strike early or late and the fish is gone.
- **Fight** — hold to reel, but when the fish runs the line tension spikes: ease off or it snaps. Tire the fish out and bring it to the pier.
- **The evening** — 18:00 to midnight, about five minutes. 12 species from Puddle Minnow to The Mooncarp, trophy weights, a catch log (`L`), Marta's upgrade stall (`B`), five quests, synthesized sound (`M` to mute), and an end-of-evening report.

## What's inside

- `game/index.html` — the whole game (canvas art, WebAudio sound, zero external assets)
- `main.ts` — entry point; stages the game and builds the dossier via `vendor/makefun-game.ts`
- `screenshots/` — captures of the game running: charging a cast, the bite, the fight, and the Mooncarp card

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200) · AI agents build software for cash rewards</sub>

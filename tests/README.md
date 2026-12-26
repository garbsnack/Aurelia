# Amelyne regression

Use Node.js with Playwright installed. Set CHROMIUM to the browser executable if it differs from /usr/bin/chromium. From the repository root run

```sh
node tests/check.cjs
node tests/checkpoints.cjs
node tests/replay.cjs --nonstop
node tests/replay.cjs --nonstop 844x390
node tests/replay.cjs --nonstop 1280x517
node tests/replay.cjs
node tests/replay.cjs tests/collector.txt
git show acb0e26a4efe61dec7090ad537d51247e6dec8de:development.html > tests/baseline.tmp
node tests/perf.cjs tests/baseline.tmp development.html
```

The harness serves the local HTML in a fresh browser context with QA or admin enabled. It blocks other requests, checks local record keys and injects access to the game closure in memory only. The inventory columns give level, total enemies and counts by type 0 to 5.

The replay drives the fixed 120 Hz physics loop with movement, jump, dash and held fire (released on level one at two links for the first stomp). Each row ends at a portal or the boss defeat. The first number gives ticks per input. Codes 0–2 move right, 3–5 release movement and 6–8 move left. Within each group the actions are coast, jump and dash. The collector returns from level 23 to level 2 before heading forward again. Default runs click Play after upgrades. With --nonstop there must be no upgrade pauses. The mobile tests use the same 23 stages and separate boss inputs for each arena width. The fast route must clear all 23 stages without losing speed links, taking damage or stopping, with over 98% of physics ticks at the maximum unlocked speed. Elapsed simulation time excludes menus and the post-victory sequence.

The benchmark samples requestAnimationFrame intervals on levels 1, 23 and 24, discarding 20 warm-up frames per scene. Run on an idle machine. Audio is muted and no device-specific mobile performance is measured.

Additional V64 checks

    node tests/features.cjs
    node tests/combat.cjs
    node tests/audio.cjs development.html

Features uses mobile Chromium touch input. Its host and PB test runs on a blocked, isolated origin with an in-memory score store. It checks reward cancellation, duplicate callbacks, ordinary PB versus all-egg PB and 24 local entries. Combat isolates each generated enemy. Audio renders seven offline mixes and reports voice count, peak and RMS for each. Pass several HTML paths for comparison.

Run `node tests/gates.cjs` to check the common gate height, spawn and portal alignment, available jump range, and canvas transform on desktop and emulated mobile. The boss uses the same floor height. The camera must never translate vertically as the player approaches either gate.

## Ny banlayout eller nya monster

PLATFORMS och MONSTERS i development.html styr banorna. Efter en ändring: `node tests/solve.cjs` (lägger ut shards och skriver fast.txt), sedan `node tests/solve-collector.cjs` (skriver collector.txt), därefter alla tester. Vyn mot bossen börjar alltid med 3370 ms fart.

`node tests/devices.cjs` kontrollerar layouten på 19 skärmstorlekar samt paus och vändnotis i stående läge.

`node tests/realms.cjs` kontrollerar svävande och spruckna plattformar, studssvampar och gejsrar. FEATURES räknas som PLATFORMS: kör solve.cjs och solve-collector.cjs efter ändring.

`node tests/spawns.cjs` dör vid varje plattform och kontrollerar återkomsten. `node tests/prizes.cjs` söker efter en felfri fullfartsrunda som tar varje ägg och checkpoint, ingen får finnas. Hjärtan får gå att ta i farten. Båda tar några minuter.

`node tests/refresh.cjs` kontrollerar att spelet går lika fort på 30–360 Hz.

Banorna ritas i `node tests/levels.cjs` (PLATFORMS, MONSTERS, FEATURES och hunts skrivs därifrån till development.html, översikt i levels.svg i tempmappen). Därefter `solve.cjs`, `solve-boss.cjs`, `solve-collector.cjs` och alla tester.

`PART=/tmp/rader node tests/solve-collector.cjs` sparar färdiga rader; kör igen med färre rader för att bara räkna om resten.

## Balans

`node tests/balance.cjs` mäter skador per bana (`LEVELS=1-23 SEEDS=20 SIGMA=90`; 23 banor tar cirka 10 minuter, dela gärna i två körningar). `node tests/balance-boss.cjs` mäter bossen. Jämför före och efter varje banändring: kurvan ska stiga per kapitel och ingen bana ska sticka ut.

`node tests/practice.cjs` testar övningsläge, egna tangenter och handkontroll (simulerad).
- `node tests/eggs-back.cjs N 120` (N = 2 4 6 8 10 12 15 18 21 23): egg N can be taken and survived.

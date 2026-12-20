# senja-archipelago-patrol

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/RadenDani992/senja-archipelago-patrol/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/RadenDani992/senja-archipelago-patrol/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

**Senja Archipelago Patrol** — a golden-hour 3D flight game over a tropical archipelago, built with Three.js in plain static files (no build step, no network requests, no external assets).

![Senja Archipelago Patrol](screenshots/1-flight.jpg)

## Features
- Built red-and-cream patrol plane: spinning 3-blade prop, lit canopy with pilot, nav lights, floats
- Living archipelago at sunset: shader sky, islands with palms, volcano with glowing crater, rotating lighthouse beam, lit village, sailboats, drifting clouds
- 3 sorties with different goals: 8 golden rings → runway landing → volcano crater survey and home
- Flight model with throttle discipline, stall sink, bank-to-turn, boost, fuel burn and hull damage
- Lit HUD: altitude, speed, heading compass, fuel/hull bars, mission card, objective marker with distance
- Chase + cockpit cameras, Web Audio engine hum and mission chimes, boost particles
- Keyboard, mouse and touch-drag steering

## Controls
W/S pitch · A/D bank · Shift/Ctrl throttle · Space boost · C camera · R restart · Mouse / touch-drag steer

## Run it

```sh
python3 -m http.server 8080 --directory game
# open http://localhost:8080
```

Play online: https://radendani992.github.io/senja-archipelago-patrol/game/

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>

# চলো ঘুরে আসি (Cholo Ghure Ashi)

A 3D downhill bicycle race through Bangladesh at golden hour, playable in the browser.

**▶ Play it free: https://cholo-ghure-ashi.pages.dev**

![Skidding down Marine Drive, Cox's Bazar](screenshots/coxs-bazar.jpg)

Made by **Nafis Bakhtiar**. Based on and inspired by [**Low Sun**](https://claude.ai/artifact/Ad1AgixsAzWAp4y6p6zkCA) by [**@brandongalang**](https://x.com/brandongalang/status/2135105706399613052). See [Credits](#credits).

## About the game

Race Akib down three mountain roads. Tuck in to gain speed, skid through the bends, squeeze past traffic for points, and get to the bottom first.

| Road | Length | What it is like |
|---|---|---|
| **Cox's Bazar** | 0.6 miles | Marine Drive above the sea, with coconut palms, moon boats and beach umbrellas |
| **Bandarban** | 0.8 miles | Three hairpins down from Nilgiri, past a golden temple and stilt houses, then a gorge |
| **Rangamati** | 1 mile | Linked bends through the hill forest, under the hanging bridge |

On the way you meet chander gari jeeps, CNGs, tomtoms, local buses, painted trucks and tourist jeeps, and pass roadside tea stalls and Bangla road signs.

| Bandarban | Rangamati |
|---|---|
| ![Bandarban](screenshots/bandarban.jpg) | ![Rangamati](screenshots/rangamati.jpg) |

## Controls

| Key | What it does |
|---|---|
| `←` `→` | Steer |
| `↑` (hold) | Tuck, for more speed |
| `Space` | Skid: tap to tighten your line, hold to slow down |
| `R` | Start over |
| `N` | Choose another road |
| `C` | Film a clip |
| `H` | Hide the on-screen text |

## What you need

- A recent desktop version of Chrome or Edge, because the game draws with **WebGPU**
- A reasonably good graphics card
- A little patience on the first visit: each road is a large download

## Run it on your own computer

You need [Node.js](https://nodejs.org). There is nothing to install or build.

```
node tools/server.mjs
```

Then open http://localhost:5178.

## What is in this repository

| Path | Contents |
|---|---|
| `game/index.html` | The page, start screen and on-screen text |
| `game/main.js`, `game/shaders.js` | Drawing: WebGPU, without any library |
| `game/game.js`, `game/play.js` | The ride, traffic, scoring and controls |
| `game/bike.js` | The bicycle and how the rider sits on it |
| `game/vehicles.js` | The Bangladeshi vehicles |
| `game/places.js` | Trees, houses, boats, bridge, temple and signs |
| `game/lush.js`, `game/paint.js` | Green hills, mist, and the materials of the added things |
| `game/run-*.js` | The three roads |
| `game/assets*/` | Textures, models and sounds |
| `tools/server.mjs` | A small local server |

## Credits

**Low Sun** is the original game, a downhill longboard ride created by [@brandongalang](https://x.com/brandongalang/status/2135105706399613052). Its engine, physics, roads, rider model, textures and sound recordings are the foundation of this project, and the credit for them belongs to its author.

**This version**, by Nafis Bakhtiar, turns it into a bicycle race through Bangladesh. New here are the bicycle and riding poses, the vehicles, the look of Cox's Bazar, Bandarban and Rangamati with their plants and landmarks, the Bangla signs, the bicycle sounds, and the name and start screen.

## Rights

No open-source licence is given here. The material that comes from Low Sun belongs to its original author, so please ask them before you reuse it. If you are the author and would like something changed or removed, please open an issue.

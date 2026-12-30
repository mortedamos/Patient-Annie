# Patient Annie

A found-footage horror game that runs in the browser. You came to film an abandoned silver mine near Leadville, Colorado, and the ground let go.

Contains flickering light and darkness. Headphones recommended.

**[Play it in your browser](https://mortedamos.github.io/Patient-Annie/)** (about 45 MB, on a computer or a phone)

## Run it yourself

You need [Node.js](https://nodejs.org).

```
cd game
npm install
npm run dev
```

Then open the address it prints. To make a finished copy in `game/dist`, run `npm run build`.

## Controls

| | Computer | Phone (held sideways) |
|---|---|---|
| Walk | W A S D | Left thumb |
| Look | Mouse | Right thumb |
| Hurry | Shift | Push further |
| Crouch | Ctrl or C | Crouch button |
| Flashlight | F | Light button |

## What's here

- `game/`: the game, built with [Three.js](https://threejs.org) and Vite
- `blender/`: the scripts and textures the mine was built from in Blender. The `.blend` files are not included
- `MUSIC_PROMPTS.md`: the prompt for the title music
- `mine_map.png`: a map of the mine. **It gives everything away**

## Updating the game

Run `node game/tools/update-build.mjs` before each commit: it writes the build number and date shown on the title screen. `sh game/tools/deploy-pages.sh` then builds the game and replaces the public copy.

## Credits

Sounds, photos, models and textures by other people are listed, with their licences, in [game/audio-source/CREDITS.md](game/audio-source/CREDITS.md) and [blender/textures/SOURCES.txt](blender/textures/SOURCES.txt).

© 2026 ArxNWorks. See [LICENSE](LICENSE), which covers only what was made for this game.

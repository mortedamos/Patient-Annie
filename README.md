# Patient Annie

A found-footage horror game that runs in the browser. You came to film an abandoned silver mine near Leadville, Colorado, and the ground let go.

Contains flickering light and darkness. Headphones recommended.

## Play it on your computer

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

## Credits

Sounds, photos, models and textures by other people are listed, with their licences, in [game/audio-source/CREDITS.md](game/audio-source/CREDITS.md) and [blender/textures/SOURCES.txt](blender/textures/SOURCES.txt).

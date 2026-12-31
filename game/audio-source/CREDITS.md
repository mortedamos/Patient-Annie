# Recordings used in the game

All from Freesound, all marked Creative Commons 0 (public domain dedication, no credit required). Downloaded 28 Dec 2026 as Freesound's high-quality MP3 previews.

| File | Original | By |
|---|---|---|
| chain.mp3 | https://freesound.org/s/387240/ | nettimato |
| chains_hang.mp3 | https://freesound.org/s/733601/ | C_Sander |
| chains_rattling.mp3 | https://freesound.org/s/108265/ | klakmart |
| drip_on_water.mp3 | https://freesound.org/s/119938/ | ftpalad |
| water_drop.mp3 | https://freesound.org/s/273870/ | beskhu |
| cave_drips.mp3 | https://freesound.org/s/177958/ | Sclolex |
| breath_slow.mp3 | https://freesound.org/s/271045/ | Kodack |
| breath_scared.mp3 | https://freesound.org/s/554307/ | casiba842 |
| breath_heavy.mp3 | https://freesound.org/s/319103/ | AbuNijmeh |
| cough.mp3 | https://freesound.org/s/336529/ | giddster |
| fox_scream.mp3 | https://freesound.org/s/634005/ | Soundburst |
| pig_scream.mp3 | https://freesound.org/s/233151/ | JarredGibb |
| water_steps.mp3 | https://freesound.org/s/369580/ | Adielees9 |
| water_wading.mp3 | https://freesound.org/s/342932/ | ryansitz |
| hello_crescendo.mp3 | https://freesound.org/s/192133/ | unfa |
| monster_wail.mp3 (downloaded 31 Dec 2026) | https://freesound.org/s/585048/ | Lashim |

Her howls (`howl_0` to `howl_4`) are layered from monster_wail.mp3 with `tools/cut-howl.py`.

## Title music
- `title.mp3`: made by the project's owner with Suno, from the prompt in `MUSIC_PROMPTS.md`. The game's copy is `public/assets/sound/title.mp3`, re-encoded at 128 kbps with its tags removed.

## Models

| Part | Original | By |
|---|---|---|
| The stalker's head (heavily resculpted) | Human Base Meshes v1.4.1, https://www.blender.org/download/demo-files/ (CC0) | Blender Studio |
| Theo's body (dressed and rigged by `blender/scripts/theo.py`) | Human Base Meshes v1.4.1, https://www.blender.org/download/demo-files/ (CC0) | Blender Studio |
| The floating sneaker (reduced, dirtied) | "MaterialsVariantsShoe", https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe, © 2021 Shopify, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/) | Shopify |
| The miners' plates and mugs (reshaped, repainted with `blender/scripts/ware.py`) | "Mug, glass, plate, knife", https://opengameart.org/content/mugglassplateknife, CC0 (only the plate and mug shapes; none of the file's images) | pasi |

The skulls come from the same Human Base Meshes pack as the stalker's head. The calls down the shaft are hello_crescendo.mp3, cut with `tools/cut-hello.sh`.

## Photos on the found phone

| File | Original | By |
|---|---|---|
| entrance.jpg | https://commons.wikimedia.org/wiki/File:Bugger_(30600308804).jpg (public domain; the name board was added) | b3tarev3 |
| maya.jpg | https://stocksnap.io/photo/woman-hiking-HOF3F4LINX (CC0; cropped, tilted and roughened) | Hiking Adventures |
| trail.jpg | https://stocksnap.io/photo/alaska-hiking-4W1BKQBQD0 (CC0; cropped, tilted and roughened) | via StockSnap |
| valley.jpg | https://www.flickr.com/photos/indigoprime/2732224227/ (CC BY 2.0, credit required on the credits screen; cropped, tilted and roughened) | Nick Taylor (indigoprime) |
| cabin.jpg | https://www.flickr.com/photos/indigoprime/2732263171/ (CC BY 2.0, credit required on the credits screen; cropped, tilted and roughened) | Nick Taylor (indigoprime) |
| mill.jpg | https://www.flickr.com/photos/indigoprime/2732274341/ (CC BY 2.0, credit required on the credits screen; cropped, tilted and roughened) | Nick Taylor (indigoprime) |
| tongues.jpg | https://unsplash.com/photos/WWAhC6r9n8U (Unsplash License; cropped, tilted and roughened) | ben frost |
| party.jpg | https://unsplash.com/photos/4C4oyeevbdg (Unsplash License; cropped, tilted and roughened) | Kwami Fattah Al Sissi |
| tunnel.jpg, eyes.jpg | taken inside the game | |

## Survey map on Casey's phone
- `phone/survey.jpg`: cropped and aged from "USGS 1:125000-scale Quadrangle for Leadville, CO 1889", U.S. Geological Survey, Historical Topographic Map Collection (public domain). https://prd-tnm.s3.amazonaws.com/StagedProducts/Maps/HistoricalTopo/PDF/CO/125000/CO_Leadville_402446_1889_125000_geo.pdf. The red pencil circle, folds and wear are ours.
- `phone/map.jpg` is redrawn over the lines of the same survey map. `phone/page.jpg` and `phone/article.jpg` were made for this game (`blender/phone_pages`).

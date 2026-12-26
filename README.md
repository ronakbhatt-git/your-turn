# Your Turn: video source

The video is drawn by code, one frame at a time, at 60 frames a second. There is no video editor project.

| File | What it does |
|---|---|
| src/main.js | Order of the scenes, timing to the two tracks (`LEN` and `PT2`), on-screen clock, transitions |
| src/s1.js, src/s2.js | Most history scenes, "No civilization did this alone", 2028 and the ending |
| src/s3.js | The 50 invention cards (`CA`, `CB`, `CD`, `CC`), the 8 graphs (`MS`), the 100 people |
| src/life.js | The numbers behind the graphs |
| src/engine.js | Shared drawing tools: text, glow, globe, paper texture |
| src/land.js | Map outlines |
| src/index.html | Loads everything |
| render.mjs | Opens the page in Chrome, saves every frame, makes one clip per scene |
| join.py | Lays the two music tracks end to end |
| music/ | The two tracks, with their own usage note |
| world.py | Makes the world life expectancy estimate for 1816 to 1950 |
| flash.py | Checks for flashing |
| pv.sh, src/sheet.mjs | Make a sheet of still previews |

To change words, years or names, search for them in s1.js, s2.js or s3.js.

## Make the ending yours
The day ends at midnight on a date that means something to the audience. Here it is summer 2028, when a class of students graduates. To choose your own:

1. In `src/engine.js`, set `END` to your date as a decimal year (2030.4 is spring 2030). The clock, the line and the year on the last graph follow it. Dates from 2028 to the early 2030s fit the layout best.
2. In `src/s2.js`, search for `Telra` and replace the two lines there with your own: `2021: Telra Institute is founded.` and `Summer 2028: its first class graduates.`
3. If your first line isn't about 2021, search for `fl(2021.4` in the same file and change both the date and the label.

## Rebuild the video
Put the folder at /root/w (the scripts use that path), create trk, seg, sh and out folders, and turn the two tracks in `music/` into 48 kHz stereo WAV files: `ffmpeg -i "music/Queen of Arenas.mp3" -ar 48000 -ac 2 trk/a.wav` (part 1, 100 BPM) and `ffmpeg -i "music/Line Continues.mp3" -ar 48000 -ac 2 trk/b.wav` (part 2, 84 BPM). Run pv.sh once to write info.json, then render.mjs, then join.py. Join the clips in list.txt with ffmpeg and add out/tracks.wav. It needs Node with Playwright, Chrome, ffmpeg, and Python with numpy, scipy.

## Version 6
Every object is a 3D line model with a moving camera. `src/g3.js` is the 3D engine (WebGL2), `models.js`, `models2.js` and `models3.js` hold the scenes, and `cards3.js` holds the invention cards. They load after `s3.js` and replace the older flat drawings. Render with `SEG=/root/w/seg_v6 node render.mjs`, then join with `list.txt`.
Labelled sizes come from published sources. Proportions without a label were drawn by eye.

## Credits
Music: *Queen of Arenas* and *Line Continues*, made by @RonakatHome with Google Flow Music (AI-generated). Map outlines: Natural Earth. Life expectancy and population by country (data/): Gapminder. Graph numbers: Our World in Data, NHGRI, and Nordhaus and Ridley. The bundled fonts are under the SIL Open Font License; each font file carries its own copyright and license notice.

## License
Copyright 2026 @RonakatHome.

You are free to share this, change it and make derivative works, including commercial ones, as long as you credit the source. This is the Creative Commons Attribution 4.0 license (CC BY 4.0). The full text is in LICENSE, and at https://creativecommons.org/licenses/by/4.0/.

Suggested credit: "Your Turn" by [@RonakatHome on X](https://x.com/RonakatHome), CC BY 4.0. If you changed something, say so.

The license covers the code and text written for this project. The music is not covered; see [music/README.md](music/README.md). The fonts, map outlines and data listed under Credits keep their own terms.

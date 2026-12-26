# Your Turn

All of human history as one day, in four minutes. The video is drawn entirely by code, one frame at a time, at 60 frames a second. There is no video editor project.

## Build the video
You need three free programs: [Node.js](https://nodejs.org) 18 or newer, Google Chrome (Microsoft Edge should also work), and ffmpeg. To install ffmpeg:

| System | Command |
|---|---|
| Windows | `winget install Gyan.FFmpeg` |
| Mac | `brew install ffmpeg` (needs [Homebrew](https://brew.sh)) |
| Debian or Ubuntu | `sudo apt install ffmpeg` |

Download this repository (Code, then Download ZIP), unzip it, open a new terminal in the folder, and run:

```
npm install
npm run build
```

That draws every scene, adds the music and saves `your-turn.mp4` in the same folder, at 1920x1080. It took about 10 minutes on a 4-core Linux computer with no graphics card.

If it stops partway, `npm run build -- --resume` keeps the scenes that are finished. If your computer struggles, try `npm run build -- --workers 2`.

Tested on Linux with Chrome. The Windows and Mac steps use the same script but haven't been tried yet, so please open an issue if something breaks. If Chrome or ffmpeg is installed somewhere unusual, set `CHROME` or `FFMPEG` to its full path.

## Change it
Words, years and names are plain text in `src/s1.js`, `src/s2.js` and `src/s3.js`. Search for the ones you want.

| Command | What it does |
|---|---|
| `npm run preview` | Saves one still from every scene as `build/preview.jpg` |
| `npm run preview -- tip:9 dome:3` | Saves stills from 9 seconds into `tip` and 3 seconds into `dome` |
| `npm run build -- tip` | Redraws one scene, and the ones that show part of it, then joins everything again. Needs one full build first |

## Make the ending yours
The day ends at midnight on a date that means something to the audience. Here it is summer 2028, when a class of students graduates. To choose your own:

1. In `src/engine.js`, set `END` to your date as a decimal year (2030.4 is spring 2030). The clock, the line and the year on the last graph follow it. Dates from 2028 to the early 2030s fit the layout best.
2. In `src/s2.js`, search for `Telra` and replace the two lines there with your own: `2021: Telra Institute is founded.` and `Summer 2028: its first class graduates.`
3. If your first line isn't about 2021, search for `fl(2021.4` in the same file and change both the date and the label.
4. Look at the result with `npm run preview -- tip:4 tip:9`, then run `npm run build`.

## What's in the folder

| File | What it does |
|---|---|
| build.mjs | Draws the frames in Chrome, joins the scenes and adds the music |
| src/main.js | Order of the scenes, timing to the two tracks (`LEN` and `PT2`), on-screen clock, transitions |
| src/s1.js, src/s2.js | Most history scenes, "No civilization did this alone", 2028 and the ending |
| src/s3.js | The 50 invention cards (`CA`, `CB`, `CD`, `CC`), the 8 graphs (`MS`), the 100 people |
| src/g3.js | The 3D engine (WebGL2) |
| src/models.js, models2.js, models3.js, cards3.js | The 3D models. They load after `s3.js` and replace its older flat drawings |
| src/life.js | The numbers behind the graphs |
| src/engine.js | Shared drawing tools: text, glow, globe, paper texture |
| src/land.js | Map outlines |
| music/ | The two tracks, with their own usage note |
| tools/world.py | Makes the world life expectancy estimate for 1816 to 1950 (needs Python with numpy) |
| tools/flash.py | Checks the finished video for flashing (needs Python with numpy) |

Labelled sizes in the drawings come from published sources. Proportions without a label were drawn by eye.

## Credits
Music: *Queen of Arenas* and *Line Continues*, made by @RonakatHome with Google Flow Music (AI-generated). Map outlines: Natural Earth. Life expectancy and population by country (data/): Gapminder. Graph numbers: Our World in Data, NHGRI, and Nordhaus and Ridley. The bundled fonts are under the SIL Open Font License; each font file carries its own copyright and license notice.

## License
Copyright 2026 @RonakatHome.

You are free to share this, change it and make derivative works, including commercial ones, as long as you credit the source. This is the Creative Commons Attribution 4.0 license (CC BY 4.0). The full text is in LICENSE, and at https://creativecommons.org/licenses/by/4.0/.

Suggested credit: "Your Turn" by [@RonakatHome on X](https://x.com/RonakatHome), CC BY 4.0. If you changed something, say so.

The license covers the code and text written for this project. The music is not covered; see [music/README.md](music/README.md). The fonts, map outlines and data listed under Credits keep their own terms.

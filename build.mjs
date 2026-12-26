// Draws the video frame by frame in Chrome, adds the music, and writes your-turn.mp4.
//
//   npm run build                    the whole video
//   npm run build -- --resume        carry on after an interrupted build
//   npm run build -- tip end         redraw only these scenes, then join everything again
//   npm run preview                  one still from every scene, in build/preview.jpg
//   npm run preview -- tip:9 dome:3  stills at these seconds of these scenes
//
//   --workers 2   how many scenes to draw at once (default 4, or fewer on small machines)
//
// Set CHROME or FFMPEG to a full path if either program is not found by itself.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, 'build');
const SEG = path.join(OUT, 'scenes');
const MOVIE = path.join(ROOT, 'your-turn.mp4');
const FFMPEG = process.env.FFMPEG || 'ffmpeg';
const FPS = 60;

// Music: part 1 plays until part 2 comes in at PART2, with a short fade. Scene timing in src/main.js follows these.
const TRACKS = [path.join(ROOT, 'music', 'Queen of Arenas.mp3'), path.join(ROOT, 'music', 'Line Continues.mp3')];
const RATE = 48000, PART2 = 168.25, OVERLAP = 0.45, FADE = 0.4;

const fail = msg => { console.error('\n' + msg + '\n'); process.exit(1); };

const args = process.argv.slice(2);
const flag = name => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const option = name => { const i = args.indexOf(name); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const preview = flag('--preview'), resume = flag('--resume');
const workersArg = option('--workers');
const workers = workersArg === undefined ? Math.max(1, Math.min(4, os.cpus().length)) : Number(workersArg);
if (!Number.isInteger(workers) || workers < 1) fail('--workers needs a whole number, such as --workers 2.');
const unknown = args.find(a => a.startsWith('-'));
if (unknown) fail(`Unknown option: ${unknown}. The options are listed at the top of build.mjs.`);

function ffmpeg(argv, input) {
  return new Promise((resolve, reject) => {
    const p = spawn(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', ...argv], { stdio: [input ? 'pipe' : 'ignore', 'pipe', 'inherit'] });
    const out = [];
    p.stdout.on('data', d => out.push(d));
    p.on('error', reject);
    p.on('close', code => code ? reject(new Error(`ffmpeg stopped with code ${code}`)) : resolve(Buffer.concat(out)));
    if (input) { p.stdin.on('error', () => {}); input(p.stdin); }
  });
}

const ff = spawnSync(FFMPEG, ['-version'], { encoding: 'utf8' });
if (ff.error || ff.status) fail('ffmpeg was not found. Install it, open a new terminal, and try again. The README has the command for your system.');

let chromium;
try { ({ chromium } = await import('playwright-core')); }
catch { fail('Run "npm install" in this folder first.'); }

async function launch() {
  const opts = {
    // Software drawing gives the same picture on every machine, with or without a graphics card.
    args: ['--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    chromiumSandbox: process.getuid?.() !== 0,
  };
  if (process.env.CHROME) return chromium.launch({ ...opts, executablePath: process.env.CHROME });
  const tried = [];
  for (const channel of ['chrome', 'msedge', 'chromium']) {
    try { return await chromium.launch({ ...opts, channel }); }
    catch (e) { tried.push(`${channel}: ${e.message.split('\n')[0]}`); }
  }
  fail('Could not start Google Chrome or Microsoft Edge. Install Chrome, or set CHROME to its full path.\n' + tried.join('\n'));
}

async function openPage(browser) {
  const page = await browser.newPage();
  page.on('pageerror', e => fail('The drawing code has an error: ' + e.message));
  await page.goto(pathToFileURL(path.join(ROOT, 'src', 'index.html')).href);
  await page.evaluate(() => window.ready);
  return page;
}

const clock = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
const jpeg = url => Buffer.from(url.slice(url.indexOf(',') + 1), 'base64');
const file = (s, i) => `${String(i).padStart(2, '0')}_${s.id}.mp4`;

const browser = await launch();
const first = await openPage(browser);
const movie = await first.evaluate(() => info());
const scenes = movie.scenes.map((s, i) => ({
  ...s, file: file(s, i),
  from: Math.ceil(s.r0 * FPS - 1e-4), to: Math.ceil((s.r0 + s.rT) * FPS - 1e-4),
}));
const find = id => scenes.find(s => s.id === id) || fail(`There is no scene called "${id}". The scenes are: ${scenes.map(s => s.id).join(', ')}.`);

if (preview) await makePreview(); else await makeMovie();

async function makePreview() {
  const shots = args.length
    ? args.map(a => { const [id, sec] = a.split(':'), s = find(id); return { s, t: sec === undefined ? s.rT * .85 : Math.min(Number(sec), s.rT - .02) }; })
    : scenes.map(s => ({ s, t: s.rT * .85 }));
  if (shots.some(x => !Number.isFinite(x.t) || x.t < 0)) fail('Write previews as scene:seconds, for example tip:9.');
  const stills = [];
  for (const { s, t } of shots) stills.push(jpeg(await first.evaluate(n => shot(n, .93), Math.floor((s.r0 + t) * FPS))));
  await browser.close();
  fs.mkdirSync(OUT, { recursive: true });
  const cols = Math.min(4, Math.ceil(Math.sqrt(shots.length))), to = path.join(OUT, 'preview.jpg');
  await ffmpeg(['-f', 'image2pipe', '-c:v', 'mjpeg', '-i', '-', '-vf', `scale=${cols > 2 ? 640 : 960}:-2,tile=${cols}x${Math.ceil(shots.length / cols)}`, '-frames:v', '1', '-q:v', '3', to],
    stdin => { for (const b of stills) stdin.write(b); stdin.end(); });
  console.log(`Saved ${path.relative(process.cwd(), to)}`);
}

async function makeMovie() {
  fs.mkdirSync(SEG, { recursive: true });
  const have = s => fs.existsSync(path.join(SEG, s.file));
  let todo = scenes;
  if (args.length) {
    // The next scene opens with a transition from the one before it, and recap shows earlier scenes again.
    const ids = new Set(args.map(a => find(a).id).flatMap(id => [id, scenes[scenes.findIndex(s => s.id === id) + 1]?.id]));
    ids.add('recap').add(scenes[scenes.findIndex(s => s.id === 'recap') + 1]?.id);
    todo = scenes.filter(s => ids.has(s.id));
    const missing = scenes.filter(s => !ids.has(s.id) && !have(s));
    if (missing.length) fail('Run "npm run build" once for the whole video before redrawing single scenes.');
  } else if (resume) todo = scenes.filter(s => !have(s));

  const total = todo.reduce((n, s) => n + s.to - s.from, 0), start = Date.now();
  let done = 0, shown = 0;
  const queue = [...todo].sort((a, b) => (b.to - b.from) - (a.to - a.from));
  if (total) console.log(`Drawing ${todo.length} scenes, ${total} frames, ${workers} at a time.`);
  const report = () => {
    const now = Date.now();
    if (now - shown < 10000 && done < total) return;
    shown = now;
    const spent = (now - start) / 1000;
    console.log(`${String(Math.floor(done / total * 100)).padStart(3)}%  ${clock(spent)} so far, about ${clock(spent / done * (total - done))} left`);
  };
  await Promise.all(Array.from({ length: Math.min(workers, queue.length) }, async (_, k) => {
    // Each worker gets its own browser so they really run side by side.
    const b = k ? await launch() : browser, page = k ? await openPage(b) : first;
    for (let s; (s = queue.shift());) {
      const to = path.join(SEG, s.file), part = to.replace(/\.mp4$/, '.part.mp4');
      const x264 = spawn(FFMPEG, ['-hide_banner', '-loglevel', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
        '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p', '-c:v', 'libx264', '-preset', 'fast', '-crf', '19',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv', '-threads', '2', '-video_track_timescale', '60000', part],
        { stdio: ['pipe', 'inherit', 'inherit'] });
      const closed = new Promise(r => x264.on('close', r));
      x264.stdin.on('error', () => {});
      for (let n = s.from; n < s.to; n += 6) {
        const urls = await page.evaluate(([n, m]) => Array.from({ length: m }, (_, i) => shot(n + i, .93)), [n, Math.min(6, s.to - n)]);
        for (const u of urls) if (!x264.stdin.write(jpeg(u))) await Promise.race([new Promise(r => x264.stdin.once('drain', r)), closed]);
        done += urls.length; report();
      }
      x264.stdin.end();
      if (await closed) fail(`ffmpeg could not save the scene "${s.id}".`);
      fs.renameSync(part, to);
    }
    await b.close();
  }));
  if (!total) await browser.close();

  console.log('Adding the music.');
  const wav = path.join(OUT, 'music.wav'), list = path.join(SEG, 'list.txt');
  await mixMusic(wav, movie.dur);
  fs.writeFileSync(list, scenes.map(s => `file '${s.file}'`).join('\n') + '\n');
  await ffmpeg(['-f', 'concat', '-safe', '0', '-i', list, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
    '-af', 'volume=2.2dB,alimiter=limit=0.75:level=0', '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', MOVIE]);
  console.log(`Done in ${clock((Date.now() - start) / 1000)}. The video is ${path.relative(process.cwd(), MOVIE) || MOVIE}`);
}

// Lays the two tracks end to end and saves one 16-bit stereo WAV.
async function mixMusic(to, seconds) {
  for (const t of TRACKS) if (!fs.existsSync(t)) fail(`Missing music file: ${path.relative(ROOT, t)}`);
  const [a, b] = await Promise.all(TRACKS.map(async t => {
    const raw = await ffmpeg(['-i', t, '-vn', '-ar', String(RATE), '-ac', '2', '-f', 's16le', '-']);
    return new Int16Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length));
  }));
  const N = Math.floor(seconds * RATE), mix = new Float32Array(N * 2);
  const endA = Math.min(a.length / 2, Math.floor((PART2 + OVERLAP) * RATE)), fade = Math.floor(FADE * RATE), at = Math.floor(PART2 * RATE);
  for (let i = 0; i < Math.min(endA, N); i++) {
    const left = endA - 1 - i, g = left < fade ? left / (fade - 1) : 1;
    for (const c of [0, 1]) mix[i * 2 + c] += a[i * 2 + c] / 32768 * g;
  }
  for (let i = 0; i < Math.min(b.length / 2, N - at); i++) for (const c of [0, 1]) mix[(at + i) * 2 + c] += b[i * 2 + c] / 32768;
  const data = Buffer.alloc(44 + N * 4);
  data.write('RIFF', 0); data.writeUInt32LE(36 + N * 4, 4); data.write('WAVEfmt ', 8); data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(RATE, 24); data.writeUInt32LE(RATE * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(N * 4, 40);
  for (let i = 0; i < N * 2; i++) data.writeInt16LE(Math.trunc(Math.max(-1, Math.min(1, mix[i] * .79)) * 32767), 44 + i * 2);
  fs.writeFileSync(to, data);
}

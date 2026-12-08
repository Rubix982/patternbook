# video

Short explainer videos for a feed (LinkedIn, 4:5, no sound), made from a scene page and checked in one command.

## Make one

1. Copy `video/template/` to where the video belongs (for a card, `runs/<card>/<name>/`), and point its script tag at
   `video/lib/timeline.js` if the copy isn't next to `video/lib/`.
2. Set the look from its own process (below, and T-062), build the DOM in `setup()`, and set every element for time
   `t` in `draw(t)`. Open the page in a browser to preview it: space pauses, the arrow keys step a frame, `?t=12.5`
   opens at 12.5 s.
3. Film and check it:

```bash
node video/make.mjs runs/<card>/<name>/index.html --secs 30-45     # → video.mp4 and report.md beside the page
node video/make.mjs <page.html> --out <dir> --skip-render           # re-check a video already made
node video/render.mjs <page.html> --stills 0,5.5,12                 # single frames, to look at a layout quickly
node video/blind.mjs runs/<card> <a.mp4> <b.mp4>                    # two videos in random order at phone size, key kept
```

`make.mjs` writes, beside the page (or in `--out`): `video.mp4` (1080×1350, 30 fps, H.264 in yuv420p, no audio),
`video.audit.json` (the text on screen every half second), `profile.json` and a contact sheet (from
`tools/video-profile.py`), and `report.md` / `report.json`. A 40-second page films in under two minutes on the M2 Pro
(about 12 frames a second); several renders at once slow each other down.

## The page's contract

`video/lib/timeline.js` keeps it; a page that doesn't use it has to set these itself.

| | |
|---|---|
| `window.__info = { frames, fps }` | before `__ready` |
| `window.__frame = async (i) => …` | draw frame `i` (time `i / fps`) and resolve once it's on screen |
| `window.__ready = true` | after data, fonts (`document.fonts.ready`) and the first frame |
| `window.__error = "…"` | if it can't run |

The page is opened with `?render&w=…&h=…&fps=…`. Nothing in it may depend on the clock: the same frame number always
draws the same picture, so a slow machine only takes longer. WebGPU is switched on, so a shader page can be filmed the
same way (the renderer is adapted from open-concept-lab `hpc/metal-gpu-bench/cinema/render.mjs`, which filmed the
GPU page's galaxies).

Keep text in the DOM or SVG, not on a canvas: the text audit reads the DOM, so a canvas page gets no type-size or
reading-time checks.

## What the report checks

| Check | Rule | From |
|---|---|---|
| Format | 1080×1350, 30 fps, H.264 yuv420p, no audio, length inside `--secs` | C-044's brief |
| Default | METHOD.md's video default checklist, 0–6; lower is further from what an unguided agent makes | C-044 |
| Type size | sentences (5+ words, or ending in . ! ? :) at least 48 px; labels at least 39 px | a phone shows the frame about 390 px wide, so these read as about 17 and 14 px, where the writeup pages settled (field notes, 2026-12-06) |
| Reading time | every text of 3+ words readable for at least words ÷ 3 + 0.5 s | about 180 words a minute, the rate subtitle guidelines allow |
| Thumbnail | the text in frame 0 | the feed shows frame 0 before anything plays |
| Bottom strip | text in the bottom 140 px | the feed's controls may sit there (assumed, not measured) |
| Scenes | the sentences in each scene, listed | to read by eye: does the first scene say what was found and why, and is every term defined where it first appears? |

## Lessons

Dated, with the run each came from.

- **2026-12-09, C-044.** Given no style, this agent makes one look in video whatever the subject: a near-black
  blue-green ground with a glow, warm off-white text, an amber accent, uppercase labels, text that fades in while rising
  a few pixels with cubic easing, no cuts, and nothing large ever moving. It is the C-005 page palette turned dark. The
  checklist is in METHOD.md, and `make.mjs` scores it: the three C-044 videos score 6/6, the template 1/6.
- **C-044.** Of the page lessons, the agent already keeps one finding at a time, real data, no decoration and labelled
  charts. It misses type size (chart labels at 24–36 px read as 9–13 px on a phone), the cause in the first scene,
  defining every term, and a look from the subject. The report checks the first; the scene list is there for the next two;
  the look is the job of the motion layer below.
- **C-044.** All three agents, unprompted, built an HTML page and filmed it frame by frame; none recorded the screen.
  That's the route here.
- **C-044.** ffmpeg's scene score found no cuts in any of the three, because every scene changes by fading. A change of
  scene is counted against what is drawn (pixels away from the ground colour), not the whole frame, or a mostly empty
  frame never seems to change.
- **2026-12-09, building make.mjs.** Text written in letter by letter shows up in the audit as many partial texts; the
  report keeps only the finished one. A 4-bit colour bin turns a dark teal ground into grey, so the profile keeps each
  bin's mean colour. The template failed its own first report (an empty first frame, a note on screen 2.5 s that needs
  5.8 s, a label too small for its length), which is what the report is for.

## Motion from the process

The unguided default moves everything the same way. Here, as METHOD step 2c does for a look, the motion comes from the
process that made the look: a pencil writes at hand speed, a stamp comes down in one step, a split-flap board flips
through the letters before it lands, hand-made texture changes every second frame. `timeline.js` has the first
helpers: `pen` and `penTime` (a path drawn at a pen's speed), `typedCount` (text at an uneven, seeded rate), `held`
(time held for n frames, as drawn animation is "on twos"), `steps`. Each look's motion notes are worked out in T-062.

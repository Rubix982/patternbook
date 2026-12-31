# video

Short explainer videos for a feed (LinkedIn, 4:5, no sound), made from a scene page and checked in one command.

## Write the story first

Before any scene, write down four things in plain sentences. If one is missing, the video will be a tour of features.

1. **Who has a problem**, at a moment the viewer knows: "Friday, 4:40 pm. One more pull request to review."
2. **What goes wrong**, shown happening to a person before it is explained: a shopper presses "Add to cart" twice and
   nothing is added, and only then does the error come up.
3. **What they missed**, and why anyone would have: the call sat two lines above where the diff starts.
4. **What is different the second time**, ending where the story began: the same Friday, and the fix is asked for.

Use the real thing's own facts: a real error, a real file, a real screen. A moment like "Friday, 4:40 pm" is a frame for
them and may be made up; an event the author is said to have lived through may not.

Then plan how the scenes hand over:

- **Open gently.** One line on its own for about 3 s, then it moves off as the first scene comes up under it.
- **Every scene grows out of the one before it.** A card opens into the page it was about; an error comes out of the
  button that caused it; a word lifts off one page and lands on the same word in the next. `Timeline.between`, `rectOf`
  and `place` do this. Hiding one scene and showing the next is a cut, and needs a reason.
- **The parts take turns.** The pointer arrives, then the thing it pressed reacts, then the camera moves, and the
  sentence comes in about 0.4 s after the picture starts to move. All of it uses one kind of motion (`Timeline.glide`).
- **No blank frames on the way.** What is on a sheet appears while the sheet is still growing, and the old words are gone
  before the new ones come in, so two texts never lie over each other.

And spend the time where the story turns:

- **Find the one moment the video is for, and slow down there.** Move closer, label what is being seen, and hold. The
  scenes that only lead up to it (scrolling, an overview, the end card) are where to save seconds.
- **Stay close enough to read.** Show a whole screen for about a second, to say what it is, then go back in. To show how
  two things are connected, move along the line between them instead of pulling out until both fit.

`docs/video/` in [prmap](https://github.com/Rubix982/prmap) is made this way.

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
node video/render.mjs <page.html> --stills poster                   # the page's own picture (window.__poster)
node video/blind.mjs runs/<card> <a.mp4> <b.mp4>                    # two videos in random order at phone size, key kept
node video/test/check.mjs                                           # tests the checks themselves on a page of planted faults
```

Write the story as beats with `Timeline.beats([{ id, say, moves }])`: each beat lasts as long as its caption needs to
be read or its moves take, so no time is typed in, and every scene is written against its beat (`B.when("ask", 0.4)`).
For a page timed by hand, `Timeline.holds(SAY, { end, at })` and `Timeline.clock(holds)` add the waits a caption
needs. What is on a sheet
moves with what is said: `Timeline.count` (a number counting), `bar` (a bar filling), `flip` (a sheet turned over in 3D
to the next one), `hinge` (a sheet swung up from lying flat), `typed`, `link` (a URL that breaks only after a
slash), and `animate` (a Web Animations keyframe animation declared once in video seconds). For depth, see "3D scenes
and CSS animations" below.

Write the story before the scenes, with the plain-story skill (`skill/plain-story`): why first, one idea a beat,
every field word explained where it first appears, one example followed through, the main point said in words, the
limits kept. `make.mjs` runs that skill's check on `window.__story`, on every label on screen and on the page's titles
(the tab, h1, #title), and lists each failure in To fix (2026-12-31: a video that passed every other check here was
unreadable outside the field; later the same day its teaser title and a list of counted fragments read as machine
writing). The title states the finding and stays up for its reading time (`OPEN = readFor(TITLE)`, as the template
does). When a reader says the script is confusing or reads as machine writing, revise it against agentic-crafter's
writing brain for what no check sees (one name per thing, old information before new); don't draft with it.

When one content on a sheet hands over to the next, fade them as exact complements (`Timeline.crossfade(u)` gives
`[out, in]`); two separate fades meet near a quarter each and leave the sheet empty for a moment.

Before filming, look at the whole video in a minute: `node video/storyboard.mjs <page.html> --size 1080x1350` takes
a still at the end of every beat (from `window.__story`) and tiles them, with `storyboard.md` listing each beat's
caption, into `storyboard/<size>/` beside the page. It is for what no check judges: a sheet dimmed until it reads as
empty, a picture that doesn't match its caption.

Then check the text without filming: `node video/make.mjs <page.html> --text` draws only the moments the audit samples
(every half second) and runs every check on the text and the story (type size, reading time, clipped, hidden, outside
the frame, overlapping, waiting at zero, empty sheets, plain story) in well under a minute, against about twelve for a
200-second film. Film once it reports nothing to fix; the film adds format, motion and the beats where nothing
moves: each beat in which nothing outside the captions moves for a quarter of a second is named by its caption, since
a beat like that is a slide. The share of still frames is still reported, but only judged for a page with no story:
it mostly measured the time captions are read.

`make.mjs` writes, beside the page (or in `--out`): `video.mp4` (1080×1350, 30 fps, H.264 in yuv420p, no audio),
`video.audit.json` (the text on screen every half second), `profile.json` and a contact sheet (from
`tools/video-profile.py`), and `report.md` / `report.json`. A 40-second page films in under two minutes on the M2 Pro
(about 12 frames a second); several renders at once slow each other down.

## 3D scenes and CSS animations

Two engines a page can use besides drawing on a canvas, both filmed frame by frame and both checked by
`test/check.mjs` (which films `test/engines.html`):

- **three.js, through `lib/scene3d.js`.** Load `lib/vendor/three.js` (three.js as one plain script, so the page still
  opens from disk; rebuild it with `sh video/tools/vendor-three.sh`, pinned to 0.188.0), then `lib/timeline.js` and
  `lib/scene3d.js`. `Scene3D.stage(canvas, { background })` gives a renderer, scene and camera; `S.path(keys, t)` moves
  the camera between keyframes `[t, { az, el, dist, at }]`, and `S.fit(points, { az, el }, { margin })` makes such a
  view framing the given points for the canvas's shape, so no distance is tuned by hand; `S.label(el, point, { show })`
  puts a page element over a 3D point, so words stay HTML and the text checks still read them, and hides it while its
  point is outside the canvas. `Scene3D.network(S, { nodes, edges, kept, axis })` draws a
  transformer's graph (TransformerLens / MIB node names: `input`, `a3.h7`, `m3`, `logits`) as its layers stacked from
  input to output, every connection a line, the kept ones (a circuit) as tubes; `net.draw(t, { reveal, hint, off, lit,
  cut, camera })` lights it for time t from beat times, like `Strip`. `grow` builds it in front of the viewer instead of
  `reveal`: one connection draws itself alone, then the rest spread out from it, a few and then thousands, while
  `net.count(t, o)` gives the number so far for a label, and `net.first` / `net.mid(k)` aim the camera at the start
  (2026-12-31: all at once, "it looks just like a clear mesh"). Each line's brightness comes from how many there
  are, so a dense graph doesn't wash out. Give the stage the sheet's colour as its background. Use depth where it shows
  the subject (a model's layers, a route through them), not as a look.
- **CSS and the Web Animations API.** `film()` pauses every animation on the page and puts it at the video's time
  before each frame, so `@keyframes` with an `animation-delay` in video seconds just work. `Timeline.animate(el,
  keyframes, { at, dur, ease })` declares one in video seconds from `setup()`, with no per-frame code. The element keeps
  its CSS before the animation starts, so set the starting state there; don't also set that property in `draw()`. CSS
  transitions are finished at once (they start when a style changes, which has no place in the video's time).

## Treated pictures (`video/lib/ink.js`)

The library's treatments, on the pictures in a video, with the motion that goes with each process. Load
`treatments/treatments.js` and `video/lib/ink.js` after `timeline.js`, then:

```js
Ink.paper(sheetEl, { ground: "#222429", seed: 5 });                 // the sheet's own fibre and tooth, made once
Ink.layer(svgEl, { process: "press", colour: "#ece4d6", seed: 9 });  // a printed picture: inked once, before it is seen
Ink.layer(svgEl, { process: "pencil", colour: "#ff7a7a", seed: 3 }); // our working: pigment on the paper's tooth
Ink.textureText(sheetEl, { process: "press" });                     // printed words carry the press's mottle
el.style.cssText += Ink.textStyle({ process: "pencil", colour: "#ff8f8f" });   // written words carry the tooth
// and make draw(t) async, ending with:  await Ink.renderAll();
```

One SVG per ink colour (`data-ink="pencil red"` on each is a convenient way to set them up). The SVG stays in the page,
hidden, as the source of truth: set its strokes as usual (`Timeline.pen`), and the layer re-inks only on the frames a
stroke changed.

| Process | What it does to the picture | How it moves |
|---|---|---|
| `press` | letterpress from `treatments.js`: ink spread, wobbly plate edges, grain, starved solids | printed once, before the sheet is seen; never re-inked |
| `pencil` | pigment catches on the paper's tooth, more where the hand pressed harder; thin lines break up | the tooth belongs to the paper, so its seed never changes and a line being drawn keeps its grain |
| `paper()` | broad uneven tone, fibre streaks, fine tooth | none: paper doesn't move |
| `minJerk(u)` | — | a hand moving a sheet: speeds up and slows down smoothly, with no jolt at either end |

`video/examples/bending-spoons/` uses all of it: C-045's guided page with treated pictures and minimum-jerk sheet
moves. Filming it takes about 7–8 minutes for 43 s, against about 2 without the treatments.

## Ways of telling the same story (`video/looks/working-papers.css`, `.js`)

The working-papers look is a kit: `working-papers.css` (fonts, colours, sheet classes) and `working-papers.js` (`WP`:
pencil geometry, the hand's one-mark-at-a-time schedule, sheets slid on by a hand, `WP.inkUp()` for every treatment).
A new video in this look needs only its sheets and its schedule. Three tellings of the Bending Spoons finding use it,
each with the same lead sheet at the start and the same verdicts at the end:

| Video | How the multiplication is shown |
|---|---|
| `video/examples/bending-spoons-strip/` | a tracing-paper strip slid across the weeks over the two charts; at weeks 1, 32 and 42 the pencil rings both readings and writes the product, and the product curve is drawn behind the strip |
| `video/examples/bending-spoons-loupe/` | page 4 redrawn as a white printed page; a magnifier reads where the cost chart turns from estimated to actual, then slides down the footnote as it reads it; then the working sheet multiplies three weeks |
| `video/examples/bending-spoons-tape/` | an adding-machine tape prints every week's sum, a line feed at a time, totals in red; the pencil marks where the measure changes and rings the peak, the last week and the totals |

The judge liked the strip first and the loupe second (2026-12-09).

## The page's contract

`video/lib/timeline.js` keeps it; a page that doesn't use it has to set these itself.

| | |
|---|---|
| `window.__info = { frames, fps }` | before `__ready` |
| `window.__frame = async (i) => …` | draw frame `i` (time `i / fps`) and resolve once it's on screen |
| `window.__ready = true` | after data, fonts (`document.fonts.ready`) and the first frame |
| `window.__error = "…"` | if it can't run |
| `window.__poster = seconds` | optional: the moment that is the video's picture; `render.mjs --stills poster` writes it as `poster.png`, for a card image or a post |
| `window.__story = { beats, terms }` | the narration as beats, for the plain-story check and the storyboard: `Timeline.story(B, OPEN, { terms })` from `Timeline.beats`. Mark the beats `role: "why"`, `"turn"` and `"limits"`; `defines` lists the field words a beat explains. Without it, `make.mjs` puts "the page sets no window.__story" in To fix |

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
| Handovers | hard cuts, each with its time | the first prmap video, 2026-12-27: a cut at every change of scene |
| Story | every sentence in order, with four questions to ask of them | the same |
| Scenes | the sentences in each scene, listed | to read by eye: does the first scene say what was found and why, and is every term defined where it first appears? |
| Clipped | text cut off by its sheet for 1.5 s or more | 2026-12-30: two sheets hid their last line once the labels went up to 48 px |
| Empty sheets | a sheet on screen with nothing on it | 2026-12-30: a tally sheet grew as an empty box |
| Stillness | still frames over 60% | the prmap videos the viewer liked were 52–56% still; a 75% still video drew "make the animations actually animations" |
| To fix | every failed check, with the helper that fixes it | printed at the end of the report and in the console |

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

- **2026-12-09, C-045.** The working-papers look, with motion from an auditor's process, read as less AI-made than the
  unguided default in a blind pick, and lost "which would you rather watch" to it: "less smoother", "more cleaner".
  The judge's tell for the default: "too neat". So the process motion fixes the tell and costs smoothness; pacing is
  the next question (the look's notes list two candidate rules).
- **C-045.** A sheet sliding over a sheet of the ground's colour changes about 10% of the frame, so "large motion"
  missed it and the checklist called a sliding video still. The profile now also counts what is drawn that jumps by
  more than 60/255 in one frame (sliding, not fading): 3.1% of the guided video's frames, 0.0% of every C-044 video's.

- **2026-12-09, after C-045: the direction.** The judge chose without another blind test: keep the look and motion
  from the process (less AI-made), make the moves smooth, and put the treatments on the pictures. The sheets now move
  on a minimum-jerk path over 0.8 s (how a hand moves something, Flash and Hogan 1985), in place of the 0.35 s stop
  that read as "less smoother". Recorded as the judge's choice, not as a tested result.
- **Treatments on a dark ground.** The treatments model ink on white paper and sit on a page by multiplying, which
  vanishes on a dark ground. `ink.js` reads a picture back as coverage and colours it onto the ground with that as its
  alpha, so light ink on dark stock works the same way.
- **The press needs two inks that differ in hue.** It separates a picture into key and spot inks by least squares;
  black with a grey spot is collinear and the solve divides by zero (the whole sheet came out solid).
- **Text texture: a mask, with room.** `background-clip: text` dropped some text inside a transformed sheet once it
  stopped moving. A mask works, but only inside the element's own box, and Caveat's d leans out of its box (the mask
  turned "26-fold" into "26-fola"). `Ink.room()` pads the box on the sides glyphs lean out and cancels it with a
  negative margin; for an element that shifts by its own width (right-aligned, centred) the margin also takes back
  the padding's share of the shift. `mask-clip: no-clip` isn't honoured by this Chrome.
- **Texture finer than about 3 frame pixels disappears in the feed.** A phone shows the frame about 390 px wide and the
  encoder smooths fine grain, so grain sizes in `ink.js` are set in frame pixels with that in mind.




- **2026-12-09, an effects gallery didn't land.** 64 clips of one static poster through the engine's styles, each
  moving the way its kind of process works (prints peeled off a block, drawings built in passes, photographs
  developing, screens switching on, crafts built row by row, live simulations). The judge: "kuch bhi samajh mei nahi
  araha hai ... the effects are cool in their own light ... much better pursuing our own direction in different
  ways." The clips had a look and no story: no question, no source, no working, no verdict. Kept local, not in the
  repository; `studio.live()` (for filming a live style frame by frame) stayed in the engine.
- **2026-12-09, ways of telling.** In the loupe, a seven-line footnote is taller than the lens, so the loupe slides
  down it as a reader's would; the page under it is marked `data-audit-skip`, since it is meant to be seen whole, and
  the lens's copy is what the text audit reads. The tape first ran 47.6 s; a line every 0.2 s and shorter holds
  brought it to 44 s.

- **2026-12-27, a product demo (prmap's README).** The first version passed by eye and failed with its viewer: "The frames
  immediately switch from one to the next. There is no easy intro to it. It is not telling a story, or a problem you
  yourself might have faced, the transitions and animations need collaboration." It showed the feature working, in the
  order of the features. Measured: 3 hard cuts, one at each change of scene, and 88% of frames still. The template
  taught the cuts: it hid one scene and showed the next. So the story and the handovers are now steps before building
  ("Write the story first"), the template opens and hands over, and the report lists cuts and prints the script.
- **The same video, second version.** The story was in the material: running the demo's code gave the error, and its
  diff turned out to start two lines below the broken call. Look for what the material does to someone before
  writing captions. The viewer: "this is pretety cool! I love the structure now. Its a good story."
- **The same video, third version.** Asked what else would improve it, the agent named five things and the viewer agreed
  to all of them: show the failure to a shopper before the error, slow down where the hidden lines open, keep the map
  close enough to read, cut 63 s to 49, and fill a card that sat empty while it grew. They are in "Write the story
  first" now. The viewer: "This is really great. I am happy".

- **2026-12-27, the same video made tall for LinkedIn.** One page makes both: opened at 1080 wide it takes a second set of
  sizes and resting places, and the story and its timing stay shared, so a fix to one reaches the other. Shrinking the
  wide frame would not have done. What changed for a phone: the captions moved to the top, the camera went closer so the
  key line can be read, and the wide panels are cropped to the part being talked about.
- **A phone's reader needs more time, in a few places.** Five pauses, 3.8 s in all, went in where the reading-time check
  or the eye asked for them. They are a list of (when, how long) that only the tall layout uses, so nothing else in the
  schedule moved.
- **Show your own example, not other people's open work.** The page around the video first listed six real pull requests
  by strangers. The author: "feels exploitative a bit". They came off, and the made-up shop, whose bug is real and can be
  run, carries the story alone.
- **No music.** A quiet piano piece, composed in code to follow the story, was tried on this video. The viewer: "cringe. xD
  keep the music out". The captions carry it in silence.

## Motion from the process

The unguided default moves everything the same way. Here, as METHOD step 2c does for a look, the motion comes from the
process that made the look: a pencil writes at hand speed, a stamp comes down in one step, a split-flap board flips
through the letters before it lands, hand-made texture changes every second frame. `timeline.js` has the first
helpers: `pen` and `penTime` (a path drawn at a pen's speed), `typedCount` (text at an uneven, seeded rate), `held`
(time held for n frames, as drawn animation is "on twos"), `steps`; and `Ink.minJerk` for anything a hand moves. Each look's motion notes are worked out in T-062.

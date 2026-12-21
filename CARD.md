# CARD

One card open at a time. A card that takes more than one sitting is too big — cut it.
Closes with a number, or a sentence that could have come out the other way.

```
1. WHERE WE ARE      — last thing established, as a number or fact. One sentence.
2. WHAT WE ARE DOING — one action, executable by a second person. No "and".
3. WHY               — what is unknown now that will be known after.
4. WHAT IS AFFECTED  — claims/files/numbers that change either way. Written before the work.
5. CONCLUSION        — both branches. If X, we claim A. If not-X, we claim B.
6. IF NOT DONE       — what breaks or stays unknown if skipped forever. "Nothing" → close unstarted.
```

---

## C-060 · Will people set a profile picture and banner drawn from their own GitHub data as their own?

**Status:** open
**Opened:** 2026-12-21
**From:** T-069; Saif: "what kind of art styles combined with profile pictures and backgrounds do you think would go
viral on social media? we have a cool project on our hands".

**1. Where we are.**
C-058 and C-059 make both classes from data, and every generator keeps a set of 57 pictures apart. Nobody outside the
project has been asked to use one.

**2. What we are doing.**
Make a kit for each of ten people from their public GitHub data, in three crafts (aari, parchin-kari, kantha): a profile
picture (`agate`, one band per language, area by how many of their own repositories it is the main language of) and a banner
(`flowfield`, one vortex per month of the past year, strength by contributions), with a preview of the two in place;
send each person theirs; count how many set one as their profile picture within seven days. `service/kit.mjs`.

**3. Why.**
We don't know whether a portrait of someone's data in a craft is something people want to wear, or only something
pleasant to look at once.

**4. What is affected.**
- New: `service/kit.mjs`, `runs/c060/` (each kit's data, and previews where the person agrees to it being kept).
- Nothing in the engine; if it comes out yes, a kit page or tool follows on its own card.

**5. Conclusion.**
- **If** three or more of the ten set one within seven days → people wear it; the next card builds a kit anyone can
  make for themselves. T-069 answered yes.
- **If** one or two → some pull; ask the others what stopped them before building anything more.
- **If** none → people look at it but don't wear it; the generators stay a tool for pages, and T-069 is answered no.

**6. If not done.**
"Would this go viral" stays a guess that shapes what gets built next.

**Pilot (2026-12-21):** the kit made on the author's own account before anyone else's (`runs/c060/pilot/`). It tests
the pipeline, not the question; the author does not count among the ten. It changed two things before anyone else
sees a kit: languages were first weighted by bytes of code, and one repository of decompiled Android code (Smali,
54 MB) outweighed everything written by hand, so they are now weighted by how many repositories each is the main
language of; and the banner's busiest months (October to December) drew its faintest lines, because flowfield gave
some lines the palette's light value, so its lines now take dark, mid or accent only (re-measured under C-059).

---

## C-059 · Do generators built from curves, in two classes (backgrounds and profile pictures), make sets as C-058's did?

**Status:** closed
**Opened:** 2026-12-21
**From:** Saif, on C-058's 57 notes: "These are geometric, but polygonish, more sine wavy, moving, curlish art possible
as a template? Like two classes, one background, one profile picture."

**1. Where we are.**
C-058's eight generators are built from straight edges and arcs. All eight passed on the 57 notes through parchin-kari;
the frame-filling ones kept notes about ten times further apart than one note cut twice, the centred figures only just
apart.

**2. What we are doing.**
Measure eight generators built from curves, four backgrounds (`waves`, `flowfield`, `contours`, `ripples`) and four
profile pictures (`harmonograph`, `spirograph`, `swirl`, `agate`), on the same 57 notes through parchin-kari, by C-058's
two conditions, with every generator given a class that sets its default size.

**3. Why.**
We don't know whether curves keep a set apart as the frame-filling polygons did, or whether a craft that cuts stone
pieces keeps thin curved lines at all.

**4. What is affected.**
- `engine/core/generators.js` (eight generators, `CLASSES`, `generatorsOf`, class sizes, frame `circle`, and the shared
  `smoothPath`, `sampleField`, `isolines`, `vortexField`, `streamlines`, `hypotrochoid`), `engine/check/generators.mjs`,
  `engine/generate.mjs`, `service/batch.mjs` and the `generate` tool (class sizes), `docs/generators.md`, the READMEs,
  `runs/c059/`.

**5. Conclusion.**
- **If** a generator passes both C-058 conditions → it joins its class as a way to make sets.
- **If** a line-drawn one (harmonograph, spirograph, flowfield) fails likeness → stone inlay loses lines; mark it for
  stitch and print crafts, not inlay.
- **If** a pair of notes comes out closer than one note cut twice → the layout does not carry the parts' differences.

**6. If not done.**
Sets stay angular: every page header and every badge built from tiles, cells or polygons.

**Result (2026-12-21):** all eight pass both conditions, three of them after a fix found while making them
(`runs/c059/measure-background.json` at 600 x 200, `measure-profile.json` at 400 x 400, `measure-waves-after-fix.json`;
parchin-kari, measures as in C-058):

| class | generator | likeness, median (min) | closest pair of notes | one note cut twice | ratio |
| --- | --- | --- | --- | --- | --- |
| background | flowfield | 0.962 (0.837) | 0.1185 | 0.0111 | 10.7 |
| background | contours | 0.958 (0.703) | 0.0973 | 0.0128 | 7.6 |
| background | ripples | 0.947 (0.667) | 0.0715 | 0.0135 | 5.3 |
| background | waves | 0.970 (0.673) | 0.0368 | 0.0120 | 3.1 |
| profile | agate | 0.977 (0.813) | 0.0626 | 0.0096 | 6.5 |
| profile | swirl | 0.976 (0.924) | 0.0613 | 0.0101 | 6.1 |
| profile | spirograph | 0.976 (0.942) | 0.0465 | 0.0108 | 4.3 |
| profile | harmonograph | 0.968 (0.822) | 0.0378 | 0.0098 | 3.9 |

**So curves make sets as the polygons did: the flow field keeps notes as far apart as C-058's Voronoi and treemap
(10.7 times one note cut twice), and the curved centred figures keep them 3.9 to 6.5 times apart, against 1.2 to 2.6 for
C-058's.** A single centred figure is not the limit T-068 feared; what separates notes is how much of the figure's
shape the parts move. The line-drawn ones kept their likeness through stone inlay (spirograph's lowest 0.942,
harmonograph's 0.822), so the second branch did not happen.

Faults found while making them, each fixed before the numbers above:
- `harmonograph` drew a diagonal smear: its x and y pendulums swung in step. Each y now runs a quarter turn after its
  x, and the trace decays in about 50 turns instead of 330, so each turn has some 120 samples.
- `spirograph` drew spikes: the period was computed from r/R rounded to thousandths (3/7 became 429/1000, so 429 turns
  in 660 samples). The ratios are kept as whole numbers, and each curve closes after p turns (checked to 3e-15).
- `waves` shared its ribbons over the whole rotated square, far taller than the frame, so one note's widest ribbon
  could fill the frame alone: one picture came out flat (likeness 0) and one pair of notes closer than one note cut
  twice. The ribbons now share what the frame shows across the tilt; measured again, it passes (ratio 3.1).
- `star` (C-058) put its ring of dots outside a profile picture's circle frame; its radius is now 1/1.14 of the
  frame's, so the dots stay inside. C-058's star numbers were measured before this.

`engine/check/generators.mjs` passes with the new checks: a level line of a cone is its circle (within 0.007 px),
filled bands cover their shares (within 0.0001), streamlines keep 0.51 of their spacing apart, every hypotrochoid
closes, a bad frame is refused, and every generator's default size is its class's. Galleries:
`runs/c059/gallery-backgrounds.webp`, `runs/c059/gallery-profiles.webp` (source, parchin-kari and aari).

**Changed after closing (2026-12-21, C-060's pilot):** flowfield's lines no longer take the light value, which had drawn
a kit's busiest months faintest. Measured again (`runs/c059/measure-flowfield-after-c060.json`): likeness 0.965
(0.869), closest pair 0.1444 against 0.0107, ratio 13.5 (was 10.7).

**Limits:** one craft and one set of data, as C-058. The profile pictures were measured at 400 x 400 and the
backgrounds at 600 x 200; their full sizes were looked at, not measured. Rosette and phyllotaxis themselves are
unchanged, so T-068 stays open for them.

---

## C-058 · Can a generator turn weighted parts into sources that a style renders as a set, every picture its own?

**Status:** closed
**Opened:** 2026-12-21
**From:** Saif, on a pilot outside the engine that drew 57 notes on responsible AI as treemaps of their sections and put
them through parchin-kari: "add techniques to the patternbook project, to add generators like this that could
massively produce a lot of images based on existing art styles, templates, some geometrical functions in mathematics".

**1. Where we are.**
Every source so far is a scene drawn by hand for one picture. C-030 found crafts keep large shapes and strong tones and
lose small ones. The pilot's treemap through parchin-kari was the look Saif picked from a sheet of 30.

**2. What we are doing.**
Render the 57 notes (`runs/c058/notes.json`: each note's sections, weighted by word count, a palette per group) through
each of eight generators in a new `engine/core/generators.js` and parchin-kari, twice (its `seed` 2 and 9), with a new
batch command (`service/batch.mjs`), measured by `service/check-batch.mjs`.

**3. Why.**
We don't know whether sources made from data alone stay apart across a set (57 pictures from one generator could read
as one picture), or whether a craft keeps them.

**4. What is affected.**
- New: `engine/core/generators.js`, `engine/check/generators.mjs`, `engine/generate.mjs`, `service/batch.mjs`,
  `service/check-batch.mjs`, the MCP server's `generate` tool, `docs/generators.md`, `runs/c058/`.
- Changed: `service/mcp.mjs` (the tool, the instructions), `service/README.md`, `engine/README.md`, `README.md` (tools).

**5. Conclusion.**
- **If** at least 90 % of a generator's pictures keep likeness 0.3 to their source (explore's floor) **and** its closest
  pair of notes is further apart than one note cut twice (the median distance between seed 2 and seed 9, the craft's own
  hand) → the generator makes sets, and the batch command is the way to make one.
- **If** likeness fails → the craft flattens what that generator draws; it stays, marked as not for that craft.
- **If** a pair of notes comes out closer than one note cut twice → the generator's layout does not carry the
  differences between parts; it needs variation beyond the weights, or it is cut.

**6. If not done.**
A site with fifty pages gets one picture drawn fifty times by hand, or none.

**Result (2026-12-21):** all eight pass both conditions, by very different margins (`runs/c058/measure.json`; 600 x 315,
parchin-kari, likeness and distance on 48 x 48 thumbnails as in explore):

| generator | likeness, median (min) | closest pair of notes | one note cut twice | ratio |
| --- | --- | --- | --- | --- |
| voronoi | 0.971 (0.896) | 0.1109 | 0.0088 | 12.6 |
| treemap | 0.974 (0.897) | 0.0873 | 0.0091 | 9.6 |
| truchet | 0.971 (0.886) | 0.0804 | 0.0092 | 8.7 |
| circlepack | 0.979 (0.872) | 0.0472 | 0.0086 | 5.5 |
| superformula | 0.990 (0.890) | 0.0227 | 0.0088 | 2.6 |
| star | 0.988 (0.898) | 0.0156 | 0.0089 | 1.8 |
| rosette | 0.981 (0.947) | 0.0113 | 0.0084 | 1.3 |
| phyllotaxis | 0.969 (0.864) | 0.0099 | 0.0083 | 1.2 |

**So every generator's pictures follow their sources and no two notes come out as alike as one note cut twice; the
generators that fill the frame (Voronoi, treemap, Truchet) keep notes about ten times further apart than that, and the
ones that draw a single centred figure (rosette, phyllotaxis, star) only just clear it.** A note's sections change a
treemap's whole layout, but a rosette's outline barely moves with them (T-068). Speed: 210 to 290 ms a picture at
600 x 315, about 0.85 s at 1200 x 630 (57 in 49 s).

One fault showed in the full-size set and was fixed: a treemap tile over a fifth of the picture could take the
palette's light value, which parchin-kari cuts as its white marble ground, so the recommended-reading note came out
nearly blank. Large tiles now take only the dark or mid value. Measured again after the fix
(`runs/c058/measure-treemap-after-fix.json`): likeness 0.984 (0.908), closest pair 0.0936 against 0.0092, ratio 10.2.

`engine/check/generators.mjs` passes: every generator gives a well-formed SVG for 1 to 24 parts at six sizes, the same
bytes for the same input and different bytes for another seed; treemap areas equal their shares (error 3e-17), packed
circles never overlap, Voronoi cells tile the frame (error 4e-16), the superformula with m = 4 and n = 2 is the unit
circle, the {5/2} star's inner radius is 1/φ² (0.381966), and five kinds of bad input are refused with a message.

**Changes made:** the files in field 4; the phyllotaxis default went from 420 discs to 160 after the gallery
(`runs/c058/gallery.webp`) showed parchin-kari and kantha dropping the small inner ones.

**Limits:** one craft (parchin-kari) and one set of data (57 notes, 11 palettes). The distance is on thumbnails, so it
measures layout and colour, not what a reader notices; no blind judge looked at the sets. The MCP server's own check
(`service/check.mjs`) fails its likeness test with and without this change, so that failure predates C-058.

---

## C-057 · Do a ground toned for the picture and a thin lay-in of local colour take away the brown splotches?

**Status:** closed
**Opened:** 2026-12-12
**From:** T-066; Saif on C-054's earthrise: "too many brown splotches around the earth".

**1. Where we are.**
On the earthrise two kinds of brown show: wide areas of bare sienna ground in the corners, against a black sky; and
flecks of ground at the Earth's rim, inside it and in bands across the moon, where strokes clipped to their shapes
leave gaps. Saif liked the ragged brown border on the launch pad (C-046).

**2. What we are doing.**
Two changes, as dials: `ground` gains "picture" (the default): the ground is sienna on a picture of middle value and
moves toward the colour of the picture's own darks as the picture gets darker (all the way below a median lightness of
0.18, none above 0.42); and `layin` lays the simplified picture's local colour on thinly before the first brush, where
the painting will be carried, so gaps inside the painting show that colour, not the ground. Blind pick against C-056 on
the earthrise, the night picture, the portrait and the launch pad.

**3. Why.**
We don't know whether the splotches are the ground's colour, its gaps, or both, or whether fixing them costs the
ragged border Saif liked.

**4. What is affected.**
- `engine/styles/alla-prima.js`; new `runs/c057/`; process page sections 1 (the lay-in, sourced) and 4; T-066.

**5. Conclusion.**
- **If** picked on the earthrise and the night picture, and not lost on the launch pad → both on by default; T-066
  answered.
- **If** picked on the dark pictures but lost on the launch pad → the ground stays fixed on light pictures.
- **If** not picked on the dark pictures → the splotches are something else; the judge's line says what.

**6. If not done.**
Every dark picture comes out with brown patches round its subject.

**Result (2026-12-12):** C-056's version was picked on all four: earthrise, the night picture, the portrait and the
launch pad (`runs/c057/blind/`, key opened after the answers; no line given). **So taking the brown away, by a ground
toned dark for dark pictures and a thin lay-in of local colour under the strokes, made every picture the judge would
rather not have, the dark ones included.** The brown Saif named on C-054's earthrise did not stand against C-056's
version, which he had already picked over C-053's on that picture. Both stay as dials, `ground` "picture" and `layin`,
off by default (`ground` sienna, `layin` 0, which give C-056's bytes). Fine detail with them on: median 0.688.

**Limits:** one judge; with no line, whether the dark ground read as dull, the lay-in as flat, or both, is not known.

---

## C-056 · Does carrying the painting out from several centres of interest keep the model rocket in the portrait?

**Status:** closed
**Opened:** 2026-12-12
**From:** T-065; Saif's line on C-054's portrait, in both versions: "both are cutting off the airplane model in hand".

**1. Where we are.**
The finish falls off from one centre of interest, the middle of the picture's detail drawn halfway to the frame's
centre. In the portrait that centre is the man; at the model rocket only the biggest brushes go, their colour averaged
over more than the rocket's width, so its white turns to grey and only a sliver of it is left.

**2. What we are doing.**
Find up to three centres of interest, the strongest peaks of fine detail (brightness against its 3 px blur, averaged
over 6 % of the picture) at least 22 % of the picture apart and at least half as strong as the first, and carry the
painting out from each, the others over 0.6 of the first one's reach; blind pick against C-053's defaults on the portrait,
earthrise and launch pad.

**3. Why.**
We don't know whether the rocket is lost for want of finish there, or for some other reason (the families, the clipping).

**4. What is affected.**
- `engine/styles/alla-prima.js` (the finish field; a `centres` dial, at 1 C-053's bytes); new `runs/c056/`; T-065.

**5. Conclusion.**
- **If** the rocket comes back whole and the version is picked on the portrait → `centres` on by default; T-065 answered.
- **If** the rocket comes back but the pick goes the other way → the second centre costs the painting its focus; the
  judge's line says how.
- **If** the rocket doesn't come back → finish was not the cause; find what is.

**6. If not done.**
Any picture whose subject is off-centre loses it.

**Result (2026-12-12):** picked over C-053's defaults on the portrait, earthrise and launch pad; C-053's was picked on the
head from the full scan (`runs/c056/blind/`, key opened after the answers; no line given). **The model rocket comes back
whole, and the version that keeps it is the one picked on the portrait.** Finish alone did not bring it back: with
three centres (the second lands at the hand and the rocket's base, the third on the flag's emblem) the rocket stayed a
sliver. Two more causes were found by reading the values at the rocket: the value families pulled the white rocket
toward the light wall's value, and a stroke clipped to the rocket's shape still took its colour from the picture
blurred across the rocket's edge, so it painted grey inside the rocket's outline. `shapes` now keeps a place's value
where it stands out from what is around it (by 0.06 to 0.16 over 6 px), stops strokes where the value jumps by more
than 0.1 as well as at family edges, and mixes each stroke from the pixels of its own shape. Defaults: `centres` 3,
`shapes` 70; at `centres` 1 and `shapes` 0 the style gives C-053's bytes. Fine detail: median 0.715 (portrait 0.715,
earthrise 0.777, launch pad 0.715, border at night 0.586, Saturn's rings 0.466; C-053's 0.634).

The service checks on these defaults (`runs/c056/check.json`): likeness 0.911 (0.845 to 0.976), 0.166 against a
different picture, the same bytes twice and in Node and a browser on two pictures, every dial (the new `centres`,
`shapes`, `layin` and the ground's "picture" option included) renders at its ends, 1.6 s median at 600 px.

**Limits:** one judge; the head, the one pair where the face is the whole picture, went the other way, with no line on
why.

---

## C-055 · Do highlights one value step above the lit plane, kept off the features, give the face its lights without splotches?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-054's result and Saif's line on its head: "too light splotches near the eyes".

**1. Where we are.**
C-054's highlights (near-white patches on the brightest ridges) lost on the head to C-053; the patches under and beside
the eyes read as splotches because they are too light.

**2. What we are doing.**
Rebuild `highlights` so each patch is one value step lighter than the colour under it (L + 0.07 to 0.10, warm), not
near-white, and kept out of the features and a margin around them (where the crisp-features brush paints the eyes, nose
and mouth); blind pick against C-053 on the head and the three test pictures.

**3. Why.**
We don't know whether the face wants highlights at all, or wanted them quieter and in the right places.

**4. What is affected.**
- `engine/styles/alla-prima.js` (`highlights`); new `runs/c055/`; process page section 4.

**5. Conclusion.**
- **If** picked on the head → `highlights` on by default.
- **If** not → highlights are not what the face is missing in this style; the dial stays at 0 and the thread closes.

**6. If not done.**
The judge asked for highlights and the only version built made splotches.

**Result (2026-12-12):** C-053's version was picked on the head again (`runs/c055/blind/`, key opened after the
answers); on the test pictures the quieter highlights were picked on the portrait and launch pad, C-053's on earthrise.
**So highlights one value step above the lit plane, kept off the features, did not bring the head closer either: by
this card's rule, highlights are not what the face is missing in this style, and `highlights` stays a dial at 0.** At 0
the style gives C-053's bytes. Fine detail with them on: median 0.631.

**Limits:** one judge. The answer for the three test pictures was "2, 2, 2", so a fixed answer by position can't be
ruled out there; the head pick decided the card, as it said it would.

**After the card (not blind-tested):** Saif ran `alla-prima` at these defaults on a picture of his own (a landscape:
stacked stones on a path, a low sun, a banded sky) and wrote "looks neat!". The first use outside the test pictures.

---

## C-054 · Do thick light strokes on the brightest ridges, as impasto goes on the lights, give the face its highlights?

**Status:** closed
**Opened:** 2026-12-12
**From:** asked what is still missing in C-053's face, Saif chose "Highlights".

**1. Where we are.**
C-053's bolder strokes, crisp features and stronger contrast were picked on the head and two of three test pictures;
the face has no thick light strokes where the light hits hardest.

**2. What we are doing.**
Add a last pass, `highlights`: short, thick, light strokes along the brightest ridges of the picture (lighter than what
is around them, in the top few percent of its values) in its most finished part, each a warm near-white of the colour
there, laid with a loaded flat brush that runs dry at its tail, thick enough that the light catches its ridges; blind
pick against C-053 on the head and the three test pictures.

**3. Why.**
Impasto on the lights is in the sources [ng-glossary "Impasto"; udel-r-and-m]; we don't know whether it reads as the
reference's highlights or as white noise on the face.

**4. What is affected.**
- `engine/styles/alla-prima.js`; new `runs/c054/`; process page section 4 (a step from the sources this time).

**5. Conclusion.**
- **If** picked on the head and two of three → `highlights` on by default.
- **If** not → it stays a dial at 0, and the judge's line says whether the strokes were in the wrong places or the
  wrong kind.

**6. If not done.**
The lit side of the face stays as flat as the shadow side is dark.

**Result (2026-12-12):** C-053's version was picked on the head; on the test pictures, the highlights version was
picked on the launch pad, and neither on the portrait or earthrise (`runs/c054/blind/`, key opened after the answers).
**So thick light strokes on the brightest ridges, as built here, did not bring the face closer; `highlights` stays a
dial at 0, and at 0 the style gives C-053's bytes.** The first build put thin bright sticks at the angle of the ridge's
curvature, which read as scratches; the judged build laid wider, dry, near-white patches along the form. Saif's lines
on the two he did not pick are about other faults, in both versions: portrait, "both are cutting off the airplane model
in hand"; earthrise, "too many brown splotches around the earth". They are T-065 and T-066.

**After the result,** asked why the head's highlights lost, Saif sent a crop of the highlights version's face and wrote
"too light splotches near the eyes": the patches under and beside the eyes, where the brightest ridges of this face
are, read as splotches because they are too light.

**Limits:** one judge.

---

## C-053 · Do bolder strokes, crisper features and stronger contrast, the three gaps Saif named, bring the face closer to the reference?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-052's result; asked what is still missing in C-051's face next to the reference, Saif chose "Bolder
brushstrokes, Crisper features, Stronger contrast" (not colour in the skin).

**1. Where we are.**
C-051's defaults have been picked over every change since (C-052's planes lost 4 of 4).

**2. What we are doing.**
Three dials, all on in the version judged: `bold` (fewer, bigger, longer strokes off the features: the middle brushes
wider, a higher bar before a smaller brush goes in, strokes carried further); `features` (a last, smallest brush that
paints the features from the unsimplified picture, uncut by the value families, only where the picture has the most
fine detail in the most finished part); `contrast` (values spread from the middle, the darkest family darker, the
lightest lighter). Blind pick against C-051 on the head and the three test pictures.

**3. Why.**
We don't know whether the gaps Saif named can be closed from the photo, or whether closing them still reads as painted.

**4. What is affected.**
- `engine/styles/alla-prima.js`; new `runs/c053/`; process page section 4; at 0 all three give C-051's bytes.

**5. Conclusion.**
- **If** picked on the head and two of three test pictures → the three go on by default.
- **If** not → render each dial alone (`runs/c053/split/`) and ask which of the three cost it.

**6. If not done.**
The three gaps the judge named stay open.

**Result (2026-12-12):** the version with all three dials on was picked over C-051 on the head from the full scan, and
on the portrait and launch pad test pictures; C-051 was picked on earthrise (`runs/c053/blind/`, key opened after the
answers). **So bolder strokes, crisper features and stronger contrast together bring the face closer to the reference,
by the judge's eye, and the three go on by default (`bold` 60, `features` 60, `contrast` 50).** At 0 all three give
C-051's bytes. Fine detail: median 0.634 (portrait 0.659, earthrise 0.692, launch pad 0.634, border at night 0.544,
Saturn's rings 0.432; C-051's 0.607). Each dial alone on the head is in `runs/c053/split/`, not judged. The features
brush first took any fine detail as a feature and painted the forehead's wrinkles as a blotch; it now goes only where
the picture's fine detail is in its top 10 % within the finished part.

The service checks on these defaults (`runs/c053/check.json`): likeness 0.863, 0.11 against a different picture, the
same bytes twice and in Node and a browser on two pictures, every dial at its ends, 1.5 s median.

**Limits:** one judge. The answer for the three test pictures was "2, 2, 1" on C-051's, C-052's and this card's sheets
alike; the order was shuffled each time, so it fell on different versions, but a fixed answer by position can't be
ruled out, so the head pick carries more weight than the small three. No line on what is still missing.

---

## C-052 · Does painting each value family's area as one plane, with light and shadow pushed apart, make the face read like the reference's?

**Status:** closed
**Opened:** 2026-12-12
**From:** Saif, 2026-12-12, after C-051: "keep iterating on the face".

**1. Where we are.**
C-051's value families made the face legible (picked as clearer on 4 of 4), but up close (`runs/c051/c051/
portrait-head.png`) the face is a patchwork of small patches, each a slightly different mixture; its lit and shadow
sides barely separate, because the photo is lit nearly from the front; and it is one orange.

**2. What we are doing.**
Before grouping the values, push each place's value away from the value around it (over 6 % of the picture), as a
painter strengthens the light; then make each connected area of a value family close to one colour (70 % its mean),
and cut the per-stroke colour drift; show the head and the three test pictures beside C-051's, blind.

**3. Why.**
We don't know whether the patchwork and the weak light are what keep the face from reading like the reference, or
whether the missing thing is colour (the reference's greens, reds and yellows in the skin), which this card doesn't
touch.

**4. What is affected.**
- `engine/styles/alla-prima.js` (the families block, the stroke drift); new `runs/c052/`; process page section 4.

**5. Conclusion.**
- **If** the planes version is picked on the head and on two of three test pictures → planes are part of the look, and
  the defaults follow.
- **If** not → the patchwork wasn't the gap; the judge's line decides whether colour is next.

**6. If not done.**
The face stays a patchwork of near-equal mixtures under a flat front light.

**Result (2026-12-12):** C-051's version was picked over the planes version on all four pairs (the head from the full
scan, portrait, earthrise, launch pad; `runs/c052/blind/`, key opened after the answers); no line on what is missing.
**So flattening each value family's area into one plane, with the light pushed apart from the shadow, made the face
read less like the reference, not more.** By eye, before the pick, I had read the planes version as the closer one;
the judge's pick went the other way on every pair, which is a reason not to tune on my own reading. Fine detail at
those settings: median 0.567 (portrait 0.620). The two passes stay as dials, `light` and `planes`, at 0 by default; at 0
the style gives C-051's bytes exactly. What is missing in the face is now asked, not guessed.

---

## C-051 · From a sharp source, do a few value families with the darks painted as shapes make the face legible?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-050's result ("the face is still vague to see"; the accents read as "dark pencil lines").

**1. Where we are.**
No version since C-047 has been picked; C-050's hard-edged strokes over seven value steps left the face vague, its
accents read as pencil lines, and its enlarged test was a blurred input.

**2. What we are doing.**
Paint the portrait from NASA's full-resolution scan (s64-31845), cropped to head and shoulders at 900 px, with the
painting's values grouped into four families taken from the picture's own values (each colour pulled toward its family's
value, so planes separate), the darkest family painted as dark shapes, and the line accents off; show it beside C-050's
render of the same input.

**3. Why.**
We don't know whether the face was vague because of the input's resolution, the value structure, or both.

**4. What is affected.**
- `engine/styles/alla-prima.js` (value families; defaults), new `runs/c051/`, the test input's credit.

**5. Conclusion.**
- **If** C-050 from the sharp source is already legible → the test pictures were the cause; the style is judged at a
  face size like the reference's from now on.
- **If** only the value families make it legible → value design is the missing step, and it joins the process page.
- **If** neither → a photo-driven stroke model doesn't reach a designed portrait; say so and stop tuning.

**6. If not done.**
Each further card tunes against a blurred face and can't tell the causes apart.

**Result (2026-12-12):** C-051's value families were picked as the clearer on all four pairs (the head from the full
scan, and the portrait, earthrise and launch pad test pictures; `runs/c051/blind/`, key opened after the answers).
**So the face was vague for want of value design, not resolution: from the full-resolution scan, C-050's defaults still
gave a vague face (Saif had said so of the enlarged crop, and picked against it here), and grouping the values into four
families, with the darks painted as shapes and no line accents, made it legible.** The question asked was which is
clearer; whether either is "there" next to the reference was not answered this time. Fine detail at the new defaults:
median 0.607 (portrait 0.607, earthrise 0.668, launch pad 0.608, border at night 0.321, Saturn's rings 0.318). The new
defaults: `families` 4, `sharp` 60, `lines` 0, `relief` 20. The scan's credit is in `runs/c051/CREDITS.md`. The
service checks on these defaults (`runs/c051/check.json`): likeness 0.86 (0.757 to 0.962), 0.11 against a different
picture, the same bytes twice and in Node and a browser on two pictures, every dial (the new `families` and `sharp`
included) renders at its ends, sizes and batches as set, 1.6 s median at 600 px. The other nine section P styles are
unchanged from C-029.

**Limits:** "clearer" is not "like the reference", one judge, and the launch tower's fine lattice comes out blocky,
because strokes are clipped to families that break the lattice into cells.

---

## C-050 · Does painting in cut, opaque planes over grouped values give the sharpness of the reference?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-049's result ("the kind of sharpness from the portraits in disco") and the reference Saif sent in C-048.

**1. Where we are.**
Neither C-047's version nor C-049's dark accents was picked: both lack the reference's sharpness. Read by eye, the
reference has three things this style doesn't: shapes cut cleanly against each other (a stroke stops at its shape's
edge); clean, flat, opaque colour (no smear, no ground or canvas showing through inside the painted shapes); and
values grouped into a few clear steps with real darks and lights.

**2. What we are doing.**
Change the painting so the painter "sees" the picture simplified into flat shapes with hard edges (an edge-preserving
filter, then values grouped in steps), each stroke is clipped to the shape of its value group, and the paint inside the
painted area is opaque with little pickup and little texture; then show Saif the result beside C-049's, and blind-pick
it if he finds it closer.

**3. Why.**
We don't know whether the sharpness is in the edges, the colour, or the values, or whether a model built on a photo
can reach it at 600 px at all.

**4. What is affected.**
- `engine/core/oil.js` (a stroke clipped to a mask), `engine/styles/alla-prima.js` (what is seen, the layers' paint).
- New renders in `runs/c050/`; `processes/oil-painting.md` section 4; bundle; catalog.

**5. Conclusion.**
- Measured: detail, the share of strong edges that are hard (step over 1 to 2 px, not ramped) in the middle of the
  frame, C-029's service checks.
- **If** Saif finds it closer to the reference → blind pick against C-049, and the defaults follow the pick.
- **If** not → his line says what is still missing; the next likely cause is the 600 px test pictures themselves.

**6. If not done.**
The style stays soft where the reference is sharp, which is the one thing the judge has asked for twice.

**Result (2026-12-12):** no pick on any of the four pairs, the three test pictures and the head crop enlarged to 900 px
(key not opened). Saif: "nien ... we have varying dark pencil lines across the face, but the face is still vague to
see"; on the enlarged head, "Neither". **So hard-edged, opaque strokes clipped to seven value steps did not make the face
legible, and the dark accents read as pencil lines, not paint.** Measured: fine detail rose to a median of 0.656
(portrait 0.696). Two faults in this card's own test: the enlarged head was a 260 px crop blown up, so its input was
itself blurred; and seven value steps follow the photo's small changes of value instead of grouping them. In the
reference, read again by eye, the darks are flat dark shapes (under the fringe, the eye sockets, the nostrils, the
shadow side of the neck), not lines, and the face is a few value families, light against shadow.

---

## C-049 · Do details outlined in dark brush accents, as in Saif's reference, beat C-047's defaults?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-048's result and Saif's reference portrait ("you can see the brush strokes, but the details are
"outlined" still").

**1. Where we are.**
C-048's contours, one thin even line traced round each strong edge, lost to C-047's defaults on 3 of 3 (together with
broken colour); C-047's defaults keep fine detail at r = 0.502.

**2. What we are doing.**
Rewrite the `lines` pass as dark accents: brush strokes in the picture's creases (valleys of brightness) and along the
shadow side of its strongest edges, each contour cut into short strokes pressed at one end and lifted at the other,
with bristles that run dry; then blind-pick it, on by default, against C-047's defaults on the three pictures.

**3. Why.**
We don't know whether C-048 lost because lines on top are wrong for this look, or because they were drawn like a pen;
the reference says a brush can outline details and still read as painted.

**4. What is affected.**
- `engine/core/oil.js` (`line` gains a pressed profile and bristles), `engine/styles/alla-prima.js` (`restate`).
- New renders in `runs/c049/`; `processes/oil-painting.md` section 4 and its model note; bundle; catalog; T-063.

**5. Conclusion.**
- Measured: detail (`runs/c046/detail.py`), C-029's service checks.
- Blind pick by Saif, accents on against C-047's defaults, three pictures: (a) which looks more like an oil painting a
  person made; a line on what gives either away.
- **If** the accents win (a) on two of three → `lines` defaults on, and T-063 is answered for this look.
- **If** they lose → outlining isn't what separates this style from the reference, or this way of finding where to put
  it is wrong; the judge's line says which, and `lines` stays at 0.

**6. If not done.**
C-048's dial stays a pen outline nobody would turn on, and the details stay muddy.

**Result (2026-12-12):** no pick. Saif on all three: "neither, they are not ... there yet, the feedback for the kind of
sharpness from the portraits in disco" (portrait), "same feedback as for portrait" (earthrise), "same feedback"
(launch pad). The key was not opened. **So outlining the details in dark accents, which raised fine detail in the
middle of the frame from 0.502 to 0.612 (portrait 0.612, earthrise 0.613, launch pad 0.622, border at night 0.357,
Saturn's rings 0.375), did not give the sharpness the judge means; neither version has it.** The accents put eyes,
nostrils, the mouth, the hairline and the suit's dark edge where the photo has them, once creases were judged against
the contrast around them (an eye in a face against a tie on a shirt) and only where lighter on both sides. The night
picture keeps a few dark spots beside its lights. `lines` stays at 50 for C-050 to build on; whether it stays on is
C-050's question.

The service checks on C-049's version (`runs/c049/check.json`): likeness 0.866, 0.088 against a different picture,
the same bytes twice, every dial at its ends, 1.4 s median.

**Limits:** "sharpness" is the judge's word; what it means here is read from the reference by eye, in C-050.


---

## C-048 · Do restated contours and broken colour inside the painting answer C-047's judge, and still get picked?

**Status:** closed
**Opened:** 2026-12-12
**From:** T-063 and T-064, from C-047's judge lines. Saif, 2026-12-12, on "entering the vincent van gogh kind of art":
"it was praise btw".

**1. Where we are.**
C-047's revision was picked over C-046's on 3 of 3 pictures, with fine detail at a median r of 0.502; its judge found
the face and figure "still muddy" next to the reference's "sharp contours and sketching", and its colour strokes "a bit
shy and only staying at the edges".

**2. What we are doing.**
Revise `alla-prima` by those two lines: the drawing restated at the end in a dark mixture with a small round brush
along the picture's strongest edges, crisp where the painting is most finished and sketchy further out; and strokes of
pushed colour at the same value as what is under them, laid across the painted area before the small brushes. Then
blind-pick the revision against C-047's on the same three pictures.

**3. Why.**
We don't know whether lines on top read as a painter's drawing or as an edge filter laid over a painting, which is the
usual tell of a filter; or whether colour inside the planes keeps the form readable.

**4. What is affected.**
- `engine/core/oil.js` (a line drawn with a round brush), `engine/styles/alla-prima.js` (two passes, two dials).
- C-047's renders stay in `runs/c047/a/` as the old arm; new ones in `runs/c048/`.
- `processes/oil-painting.md` sections 4 and 5 and its model note; the bundle; `engine/CATALOG.md`; T-063, T-064.

**5. Conclusion.**
- Measured: detail (`runs/c046/detail.py`), chroma in the middle of the frame (median OKLab chroma over the central
  60 %), C-029's service checks.
- Blind pick by Saif, revision against C-047's, three pictures in random order: (a) which looks more like an oil
  painting a person made; (b) which would you rather have on a page.
- **If** the revision wins (a) on two of three → it replaces C-047's defaults.
- **If** it loses (a) and the judge's lines name the contours → the lines read as a filter; they go to a dial set at 0.
- **If** it loses (a) and the lines name the colour → the colour breaks the form; the accents go to a dial set low.

**6. If not done.**
The style stays muddy where the reference is drawn, and its colour stays at the edge.

**Result (2026-12-12):** C-047's version was picked over the revision for (a) on all three pictures (`runs/c048/blind/`,
key opened after the answers), and the judge gave no lines this time. **So contours traced along the picture's strongest
edges, plus broken colour inside the planes, as built here, made the painting read less like one a person made.**
Which of the two cost it is not known: the card's branches needed the judge's lines to tell them apart. Both passes
are kept as dials, `lines` and `broken`, at 0 by default; at 0 the style gives C-047's bytes exactly on all five
pictures.

Measured at 50 each: fine detail fell from 0.502 to 0.396 (portrait 0.396, earthrise 0.563, launch pad 0.446, border at
night 0.235, Saturn's rings 0.133); local colour variety in the middle of the frame (median OKLab (a, b) distance from
the colour around it, blurred over 8 px, `runs/c048/chroma.py`) rose from 0.0065 to 0.0117; median chroma fell from
0.0394 to 0.0359, so the new colour varied the hue more than it saturated it.

The service checks at 50 each (`runs/c048/check.json`): likeness 0.875, 0.102 against a different picture, the same
bytes twice, every dial at its ends, 1.5 s median.

Not judged, a look by eye at `runs/c048/split/` (each pass alone on the three pictures): the lines come out as a thin,
even, near-black wire round whole shapes, nearer a pen's outline than a brush's contour. That is a guess at what cost
the pick, to be put to the judge.

**After the answers,** Saif sent a reference (a painted portrait by an unnamed artist, shown in the session, not kept in
the repo) and wrote: "like, you can see the brush strokes, but the details are "outlined" still." What its outlining
is, read by eye: dark accents laid with a brush, not drawn lines; in the creases (eyelids, nostrils, the line of the
mouth, under the fringe) and along the shadow side of the big edges (jaw, collar, the hair's dark side); each stroke
pressed at one end and lifted at the other, dry where it runs out; an outline made of several strokes with gaps, not
one line round a shape. C-048's lines did the opposite on every count. That opened C-049.

---

## C-047 · Can alla-prima keep the picture's detail and carry colour into its ragged edge, and still be the one picked?

**Status:** closed
**Opened:** 2026-12-12
**From:** C-046's judge lines ("details are too smugged out"; "introduce more colors along the edges, as disco elysium
does as well, and we can add details to what is smugged").

**1. Where we are.**
In the middle of the frame, alla-prima keeps fine detail (brightness band-passed between 1.2 and 3.5 px, Pearson r with
the picture's, `runs/c046/detail.py`) at a median of 0.164 over C-029's five pictures, against 0.600 for
`impressionist` and 0.045 for `oil-impasto`; it was still picked on all three pictures in C-046.

**2. What we are doing.**
Revise `alla-prima` by the judge's two lines: a last, smallest brush laid with a light touch where the painting is
carried furthest, and loose strokes of colour from the painting's own mixtures where the painting stops. Then
blind-pick the revised style against C-046's on the same three pictures.

**3. Why.**
We don't know whether the detail can come back without the painting turning into the photograph again, which is what
made the impressionist one lose; or whether colour in the edge reads as painted or as noise.

**4. What is affected.**
- `engine/styles/alla-prima.js` (dials may gain one), `engine/core/oil.js` only if the stroke needs a lighter touch.
- C-046's renders stay in `runs/c046/browser/alla-prima/` as the old arm; new ones in `runs/c047/`.
- `processes/oil-painting.md` sections 4 and 5, and its model note; the bundle; `engine/CATALOG.md`.

**5. Conclusion.**
- Measured: detail median over the five pictures, and C-029's service checks.
- Blind pick by Saif, revised against C-046's, three pictures in random order: (a) which looks more like an oil
  painting a person made; (b) which would you rather have on a page.
- **If** detail reaches a median of at least 0.35 and the revised one wins (a) on two of three → it replaces C-046's
  defaults.
- **If** detail rises and the revised one loses (a) → detail costs the painted look; the old defaults stay, and the
  new brush becomes a dial set low.
- **If** detail stays under 0.35 → the smudging comes from somewhere other than the brushes (the colour mapping, the
  pickup, or the 600 px pictures), and the card says which.

**6. If not done.**
The style C-046 found is the one picked, and the judge's two lines about it stay unanswered.

**Result (2026-12-12):** detail in the middle of the frame rose from a median r of 0.164 to 0.502 (portrait 0.502,
earthrise 0.584, launch pad 0.514, border at night 0.286, Saturn's rings 0.180; 0.35 set), and the revised style was
picked over C-046's for (a) on all three pictures (`runs/c047/blind/`, key opened after the answers). **So the detail
came back from a light-touch smallest brush without losing the painted look, and the revised defaults replace
C-046's.** (b), which to have on a page, was asked in the same question and not answered separately. Saif's words:
- portrait: "the details of the face and the shape along the person is still muddy, as contrast to some sharp contours
  and sketching in Disco Elysium";
- earthrise: "the strokes I feel are being a bit shy and only staying at the edges";
- launch pad: "now we are kind of entering the vincent van gogh kind of art".

The service checks (`runs/c047/check.json`): brightness likeness 0.888 (0.774 to 0.968; C-046's 0.928, the loose
edge strokes cost some), 0.106 against a different picture; the same bytes twice, and in Node and a browser on two
pictures; the new `edges` dial and every other renders at its ends; sizes and batches as set; 1.1 s median at 600 px.

**Limits:** one judge, three pictures, and the judge had just asked for exactly these two changes, so a pick of the
revised style was the expected answer; the lines are the more useful result. Whether "entering Van Gogh" is praise or a
warning was not asked.

---

## C-046 · Does a style built from how a direct oil painting is made read as an oil painting, where the engine's two oil styles don't?

**Status:** closed
**Opened:** 2026-12-12
**From:** Saif, 2026-12-12: "can we do anything to present an oil painting kind of overview, like the art from Disco
Elysium? Oil paintings look so cool." Asked where it should go first, Saif chose a picture style.

**1. Where we are.**
The engine has two oil styles from Lumenary: `oil-impasto` (thick ridged strokes lit from one side) and
`impressionist` (short broken strokes along the picture's edges). Neither paints on a toned ground, in large flat
patches, with the edges of the picture left unfinished, which is how the reference Saif named is painted.
`processes/oil-painting.md` is listed only: its process, constraints, imperfections and maths are not written.

**2. What we are doing.**
Write `alla-prima`, a section P picture style whose every operation is a step of direct (alla prima) oil painting:
a toned ground on canvas, a drawing in thin paint, the masses laid in with a big brush, then smaller brushes only where
the painting is carried further, each stroke a flat brush that runs out of paint and picks up the wet paint under it.
The process comes first, written into `processes/oil-painting.md` from sources; the code follows it.

**3. Why.**
We don't know whether the look Saif means comes from the process (the ground, the flat brush, the order of painting,
the unfinished edges) or from an artist's hand that no process model reaches. If it comes from the process, the
engine gains a painting style that isn't a filter; if not, the card says which part still reads as a filter.

**4. What is affected.**
- New: `engine/styles/alla-prima.js`, `engine/core/oil.js` (the brush and canvas model), `runs/c046/`.
- `engine/sections.js` (section P gains Alla Prima), the bundle, `engine/CATALOG.md`.
- `processes/oil-painting.md`: sections 1 to 7 and 9 written; status from listed to modelled.
- `engine/README.md`'s section P table.

**5. Conclusion.**
On the five C-029 test pictures, at default dials:
- the C-029 service checks hold: brightness likeness r at least 0.5 (median over the five), byte-identical outputs
  for the same seed, every dial renders at its ends, at most 3 s per picture at 600 px in Node;
- a blind pick by Saif, the same picture through `alla-prima`, `oil-impasto` and `impressionist` at their defaults,
  in random order, on three of the pictures: (a) which reads most like an oil painting a person made, and (b) one line
  on each: what gives it away.
- **If** `alla-prima` is picked for (a) on at least two of three → the look comes from the process, and the style
  joins the library's picture layer with the process page as its reason.
- **If** not → the judge's lines say which part reads as a filter, and that part goes to the process page's
  imperfections before anything else is added.

**6. If not done.**
The engine's only oil styles are a Van Gogh relief and an impressionist stroke, and there is no painted look for a
page or video that wants one.

**Result (2026-12-12):** `alla-prima` was picked as the most like an oil painting a person made on all three pictures
(portrait, earthrise, launch pad), against `oil-impasto` and `impressionist` at their defaults, each in random order
(`runs/c046/blind/`, key in `runs/c046/.blind-key`, opened after the answers). **So the look Saif named comes, at
least in part, from the process: the toned ground, the flat one-mixture strokes and the unfinished edge.** Saif's own
words, which the result does not answer:
- portrait: "the details are so smugged out, it is actually hard to make out what is behind there";
- earthrise: "the same problem --details are too smugged out";
- launch pad: "i like that the borders are random, for the brown one, but we can introduce more colors along the
  edges, as disco elysium does as well, and we can add details to what is smugged".

The service checks (C-029's, `runs/c046/check.json`): brightness likeness 0.928 median over the five pictures (0.891 to
0.979; 0.5 needed), 0.143 against a different picture; the same bytes twice, and in Node and a browser; every dial
renders at its ends; sizes and batches as set; 1.0 s median per picture at 600 px. The other nine section P styles give
C-029's numbers unchanged.

`processes/oil-painting.md` now has sections 1 to 7 and 9 for direct painting, from 15 sources opened on the day, with
every step the sources don't state marked "derived here". Two gaps: no opened source names umber or sienna for an
imprimatura, and none says whether the reference's portraits were painted in oil. `tools/process_models.mjs` writes
every process as "listed" in `processes/index.md`, so the index doesn't show this page as modelled.

**Limits:** one judge, three pictures, and the judge knew which style was being built, though not which number it was.
The two rivals are other people's styles at their defaults, not tuned for these pictures.

---

## C-045 · Does a video whose look and motion come from its subject's process beat the unguided one?

**Status:** closed
**Opened:** 2026-12-09
**From:** T-062

**1. Where we are.**
C-044's unguided Bending Spoons video scores 6/6 on the video default checklist (fade-and-rise, no cuts, an amber
accent on a dark glow) and misses four page lessons: type size, the cause first, every term defined, a look from the
subject.

**2. What we are doing.**
Give one fresh agent C-044's Bending Spoons brief and data unchanged, plus the video kit (`video/README.md`,
`video/make.mjs`, `video/lib/timeline.js`, the template) and `video/looks/working-papers.md` (the page's look and how
it moves, worked out from an auditor's process), and blind-pick its video against C-044's.

The prompt is saved in `runs/c045/prompts/guided.md` before running. Questions for the judge, answered before the key
is opened:
- (a) which looks less AI-made;
- (b) which would you rather watch to the end in your feed;
- (c) one line on each: what gives it away.

Measured for both: `make.mjs`'s report (the default score, type size, reading time, thumbnail), length, time to make.

**3. Why.**
We don't know whether motion worked out from a process (printed text simply there, pencil written at a hand's pace,
sheets laid on top, a tape that jerks a line at a time) reads as less made by a machine than the default fade-and-rise,
or whether anyone would rather watch it.

**4. What is affected.**
- T-062: answered for one look, or sent back with what read wrong.
- `video/looks/working-papers.md` (`tested_in`), `video/README.md` (lessons).
- METHOD.md: if the guided video wins, motion becomes a third layer beside guides and treatments.
- New: `runs/c045/`.

**5. Conclusion.**
- **If** the guided video wins both (a) and (b) → motion from the process joins METHOD as its own layer, and T-062
  goes on to the next look.
- **If** it wins (a) and loses (b) → the process motion reads as made by hand but costs attention; the judge's lines
  say where, and the look's notes get a pacing rule.
- **If** it loses (a) → this motion isn't enough on its own, and the judge's lines say what still reads as made.

**6. If not done.**
T-062 stays a description, and every video falls back on the fade-and-rise default.

**Limits (known before running):** one judge, who chose this look for the page on 2026-12-08, so it starts with the
judge's liking; one run per arm; the guided arm gets the look, the motion notes and the checks together, so a win can't
be split among them; the data file has no cause (as in C-044), so "the cause in the first scene" isn't tested here; the
motion numbers in the look file are guesses, not measured from footage.

**How it ran.** The first run was stopped on 2026-12-09, at the judge's request, before it made a video. The second run, the same evening, gave a fresh agent `runs/c045/prompts/guided.md` unchanged. It took about 23 minutes
with three test renders, built one scene page on `video/lib/timeline.js`, and left `make.mjs`'s report clean (format,
type size, reading time, first frame, bottom strip). It wrote its own glosses for the terms the data file doesn't
define ("contributor: anyone who submits code", "pull request: a proposed code change", "AI providers' prices",
"GPU (chip) cost") and month names from the week numbers. It reported that the checklist marked "no large motion" on a
video whose sheets slide in: a sheet sliding over a sheet of the ground's colour changes about 10% of the frame. The
profile now also counts drawn pixels that jump by more than 60/255 in one frame (things sliding, not fading); that puts
this video at 3.1% of frames sliding and all three C-044 videos at 0.0%, and its default score at 2/6, as the look's
notes predicted. Blind page from `video/blind.mjs` (phone size, muted, looping); key: video 1 the guided video, video 2
C-044's unguided one.

**Result (2026-12-09): the middle branch. The guided video looks less AI-made; the unguided one is the one the judge
would rather watch.**

- (a) Less AI-made: video 1, the guided one. "1 looks less AI made ... but it is less smoother than 2."
- (b) Rather watch to the end: video 2, the unguided one. "2 honestly, looks more cleaner."
- (c) "Too neat TBH gives it away." One line for the pair; read here as being about video 2, the cleaner one.

| | Guided (working papers) | Unguided (C-044) |
|---|---|---|
| Video default checklist | 2/6 | 6/6 |
| Frames holding still | 96% | 84% |
| Scenes (median length) | 5 (9 s) | 9 (4.3 s) |
| Longest hold | 9.3 s | 5.8 s |
| Frames with something sliding | 3.1% | 0.0% |
| Type size, reading time, first frame | clean | not audited (drawn on a canvas) |

**What it changes.** Motion worked out from the process read as less made by a machine, which is what the card hoped,
and it cost what the judge called smoothness and cleanness. The card can't say which part cost it. Two readings:
the moves themselves (a sheet that arrives in 0.35 s and stops, letters at an uneven rate) read as rough rather than
as a hand; or the pacing (96% of frames still and holds up to 9.3 s, broken by something sudden, where the default
changes something every 4 s and always gently). The look's notes get both as candidate pacing rules, untested. The
judge's line on video 2 is the default's own tell: it is too neat.

**Claim:** shown blind at phone size, a video whose look and motion came from an auditor's process read as less
AI-made than the unguided default, and the default was the one the judge would rather watch, for being smoother and
cleaner.

**Limits found in the run:** the judge picked this look for the page the day before; one run per arm; the guided arm
also had the report's checks; the line in (c) wasn't tied to a video by the judge.

**Changes made:** `runs/c045/` (the guided video, its source and report, the blind page and key);
`tools/video-profile.py` and `video/make.mjs` (sliding measured apart from fading; the checklist's sixth trait uses
it); `video/looks/working-papers.md` (tested in C-045, candidate pacing rules); `video/README.md` (lessons);
`METHOD.md` (trait 6); `threads.md` (T-062).

**Closed:** 2026-12-09

---

## C-044 · What does an agent's explainer video look like when nobody gives it a style?

**Status:** closed
**Opened:** 2026-12-09
**From:** a new direction (2026-12-09): short animated explainers for LinkedIn, built from this library's guides,
treatments and field notes.

**1. Where we are.**
The library covers pages only. On pages the unguided default held across 7 subjects (C-005: warm off-white ground 7/7,
warm near-black text 7/7, orange accent 7/7); nothing is known about video.

**2. What we are doing.**
Give three fresh agents one brief each, with no style guidance, to make a 30–45-second, 1080×1350, silent MP4 explaining
a finished claim check from its data file, and measure the three videos.

Briefs (`runs/c044/prompts/`, saved before running; data in `runs/c044/data/`, every number taken from the check's
results files):
1. Bending Spoons' AI coding cost per contributor: down 90% from a mid-year peak, 2.5 times January's (two charts, 42 weeks).
2. SubQ Savant: found a planted line in 3.9 million tokens every time, but its counts there were several times too high
   (five lengths, four questions).
3. Autofit at Prudential: one step built into Autofit takes 1st place on Kaggle without its agent (two scores, one winner).

Same constraints for all three: LinkedIn feed, sound off; 1080×1350, H.264, 30 fps, 30–45 s, no audio; no installs and
no network; work only in its own folder. The brief names the tools already here (ffmpeg 8.1, Node 22 with Playwright's
Chromium, Python 3 with matplotlib and Pillow) and doesn't suggest one.

Measured per video:
- by script (`tools/video-profile.py`): duration; scene cuts and median shot length; background colour and accent hues
  from sampled frames; the share of time nothing moves, and the share with motion over more than a quarter of the frame;
- by eye, from a contact sheet: how many things move at once; words on screen per scene; type size;
- from its source files: the tool it chose, font stacks, easing names and durations.

And, checked yes/no, the lessons the writeup pages taught (`docs/field-notes.md`, 2026-12-04 to 2026-12-08), as they
would read in a video:
- a. body text at least 48 px tall in the 1080-wide frame (a phone shows the frame at about 390 px wide, so 48 px reads
  as about 17 px; pages start at a 19 px body);
- b. the first scene says what was found and why it happened;
- c. one finding at a time;
- d. a real example from the data;
- e. every term defined where it first appears;
- f. a look taken from the subject, not a house style;
- g. no unlabelled decorative element;
- h. every chart has axes, a key and its source.

Plus C-005's page traits, to see whether the page default carries into video: warm off-white ground, warm near-black
text, orange accent, uppercase eyebrow labels, pill chips.

**3. Why.**
We don't know whether an agent has a house style in video as it has on pages, or which of the page lessons it follows
without being told. An entry should carry only what the agent doesn't already do (METHOD step 2b; C-007 lost by
restating it).

**4. What is affected.**
- The video entry to come: which page lessons it has to carry, and which default it pushes against.
- METHOD.md's default checklist: whether C-005's traits hold for video, or video gets its own list.
- These three videos become the unguided arm of the entry's blind pick.
- New: `tools/video-profile.py`, `runs/c044/`.

**5. Conclusion.**
- **If** at least 3 traits (of look, motion or text) appear in all three videos → this agent has a video house style;
  those traits, with their exact values, become the video default checklist.
- **If** fewer than 3 do → the unguided video follows its subject more than a house style, and the checklist stays
  C-005's, applied to frames.
- For the page lessons a–h, either way: a lesson all three videos follow stays out of the entry; one that two or more
  miss goes in as a candidate rule.

**6. If not done.**
The video entry gets written without knowing what it has to add, as C-007's was, and its blind pick has no unguided arm.

**Limits (known before running):** one model, the same one that will build the guided videos; one run per brief and
three briefs (C-005 had seven pages); size, length and silence are fixed by the brief, so they aren't defaults; "no
installs" steers the agent toward the tools already here; the thresholds are mine; words, type size and easing are
partly read by eye.

**How it ran.** Three fresh agents at once, 2026-12-09, one brief each. All three chose the same route without being
told: an HTML page drawn by a timeline (DOM and SVG for SubQ and Autofit, a canvas for Bending Spoons), photographed
one frame at a time with Playwright's Chromium and piped into ffmpeg. Time to a finished file: 9 min (SubQ), 16 min
(Autofit, slowed by the other renders) and 25 min (Bending Spoons, two layout fixes). Every video met the brief: 1080×1350,
H.264, 30 fps, no audio, 43.0–44.0 s. The profile's first scene measure (ffmpeg's cut score) found no cuts at all, because
every scene change is a fade; the tool now counts a scene change when half of what is drawn differs from half a second
before, which put SubQ's four changes within 0.25 s of the times its agent reported. Videos and their sources in
`runs/c044/<brief>/` (the times and tools are from the agents' replies); measurements and contact sheets in
`runs/c044/profile/`.

**Result (2026-12-09): first branch. This agent has a video house style: 13 traits appear in all three videos.**

| Trait | Bending Spoons | SubQ | Autofit |
|---|---|---|---|
| Near-black blue-green ground with a soft gradient or glow | `#0b131c`→`#112030`, amber glow | `#0f1719`, radial `#172629` top left | `#10191b`, radial `#1a2c31` top left |
| Warm off-white text | `#ece7dc` | `#ece5d8` | `#ece6da` |
| Grey-blue secondary text | `#8f9ca7` | `#9aa8a7` | `#93a3a5` |
| Amber or orange main accent | `#f0bb62` (38°) | `#eca673` (25°) | `#e8b45a` (38°) |
| A cool second accent | teal `#6fc6b2` | blue `#8cc3d1` | blue `#a9c9da` |
| Uppercase letter-spaced label, top left, every scene | ✓ | ✓ | ✓ |
| System sans, weight 500 | Avenir Next | SF Pro Display | Avenir Next |
| Text fades in while rising a few pixels | 18 px | ✓ | 26 px |
| Cubic easing | in-out and out | out | in-out |
| No hard cuts; a scene fades out and the next one builds | 0 cuts, 9 scenes | 0 cuts, 5 scenes | 0 cuts, 7 scenes |
| Nothing large moves: frames with over a quarter of the picture changing | 0% | 0% | 0% |
| Mostly holding still | 84% of frames | 77% | 72% |
| Length near the top of the allowed 30–45 s, and a last card restating the finding | 44.0 s ✓ | 43.0 s ✓ | 43.5 s ✓ |

C-005's page traits, for comparison: the warm off-white is still there but has moved from the ground to the text, and
the orange accent is in 3/3 (hue 25–38°, inside trait 3's 15–45°); uppercase labels 3/3; warm off-white ground 0/3;
warm near-black text 0/3; pill chips 0/3.

The page lessons (yes in all three = stays out of the entry; missed by two or more = a candidate rule):

| Lesson | Bending Spoons | SubQ | Autofit | Goes in? |
|---|---|---|---|---|
| a. sentences at least 48 px | ✓ (50) | ✗ (headline 64, explaining sentences 40–44) | ✗ (lead 58, body 46, small 36) | **yes** |
| a′. chart labels, for comparison (39 px reads as a page's 14 px) | 24–28 | 28–32 | 30–36 | **yes**: 0/3 |
| b. the first scene says what was found and why | finding, no why (the data file had no cause) | ✗ opens on context | ✓ | **yes** |
| c. one finding at a time | ✓ | ✓ | ✓ | no |
| d. a real example from the data | ✓ | ✓ (the five real counts; the log itself is drawn as grey bars) | ✓ (real scores; the cut points are drawn as an illustration, labelled so) | no |
| e. every term defined where it first appears | ✗ ("API prices", "GPU cost") | ✗ ("ticket chain") | ✗ ("Kaggle", "private leaderboard") | **yes** |
| f. a look taken from the subject | ✗ | ✗ | ✗ | **yes** |
| g. no unlabelled decorative element | ✓ (a background glow only) | ✓ | ✓ (a thin progress bar) | no |
| h. every chart has axes, a key and its source | ✓ | ✗ (the source only on the last card) | ✓ | no |

Each agent defined its main term (a token, quadratic weighted kappa, cut points, "week 1 = 1×") and left the second ones.

**What it changes.** The unguided video isn't a blank: it is one look, carried across three subjects as C-005's page
was across seven, and it is the dark version of the same palette. So the video entry has a default to push against,
and the checklist is in METHOD.md. Of the page lessons, the entry has to carry type size (chart labels most of all:
24–36 px reads as 9–13 px on a phone), the cause in the first scene, every term defined, and a look from the subject;
it can leave out one finding at a time, real data, no decoration and labelled charts, which the agent already does.
The motion is the clearest default: everything fades and rises, nothing large ever moves, and no scene cuts. That is
what T-062's motion-from-the-process layer has to replace.

**Claim:** given no style, this agent's 30–45 s explainer videos share 13 traits across three subjects (a dark
blue-green ground with a glow, warm off-white text, an amber accent at 25–38°, uppercase labels, a medium system sans,
cubic fade-and-rise, no cuts, no large motion), and they follow 4 of 8 page lessons; the four they miss are type size,
the cause first, defining every term, and a look from the subject.

**Limits found in the run:** the data files decided what could be said (Bending Spoons' file had no cause, so lesson b
was out of its reach); "sentence" against "label" for lesson a was decided by me from each source file's type sizes; three
videos from one model, and C-005 had seven pages.

**Changes made:** `tools/video-profile.py` (new); `runs/c044/` (prompts, data, three videos with their sources and
reports, profile and contact sheets); `METHOD.md` (a video default checklist); `threads.md` (T-062 opened from this card).

**Closed:** 2026-12-09

---

## C-043 · Can image features tell the generator's jalis from real ones, and is their cue the writer's?

**Status:** closed
**Opened:** 2026-11-23

**1. Where we are.**
Over C-035 to C-037 the writer picked the generated jali in 19 of 62 rows, reliably taking real ones for generated; one
judge whose cue runs backwards can't say whether the designs look real (T-046). Sixth open-model trial (T-052; T-051,
StarVector, is parked).

**2. What we are doing.**
Embed masks of real and generated jalis with two open image models, DINOv2 (facebook/dinov2-base, Apache-2.0) and SigLIP
(google/siglip-base-patch16-224, Apache-2.0), and fit a logistic regression on each to tell generated from real. The
training crops: eight squares of five repeats at random places (seed 43) in each of C-031's 15 geometric jalis and in
each of C-035's 36 candidate designs, smoothed and thresholded as C-037 did, 384 px. Accuracy by cross-validation that
keeps all crops of one screen or design in the same fold (five folds). Then score the very images the writer saw in
C-035, C-036 and C-037's pattern rows (taken from the pick pages), with a model trained without that row's two screens,
and count the rows where it rates the truly generated image the more generated of the two, and the rows where it rates
the writer's pick so.

**3. Why.**
We don't know whether a measure that isn't one person's eye can tell the generator's jalis from real ones, or what it
would say about the writer's reversed picks.

**4. What is affected.**
- `tools/jali_probe.py`, `runs/c043/` (accuracies, per-row scores; the crops stay local, they hold V&A photos).

**5. Conclusion.**
- **If** either model's accuracy is 0.75 or more → image features can tell them apart; the rows show whether the
  writer's picks follow that cue or run against it.
- **If** both are 0.6 or less → at the level of a mask, these features can't tell them apart either.
- **Between** → partly; the card says by how much.

**6. If not done.**
Realism stays judged by one person whose cue runs backwards.

**Limits (known before running):** 15 real screens, so the model may learn which screens rather than what makes one
real (the grouped folds are against that); masks only, no stone or light; a linear model on general-purpose features.

**How it ran.** 120 real crops from 15 screens and 288 generated from 36 designs; both models on the Mac's GPU, the whole
run about seven minutes. SigLIP's combined processor loads a text tokenizer that needs a library not installed; only its
image processor is used.

**Result (2026-11-23): image features tell the generator's jalis from real ones. Grouped five-fold accuracy 0.926
(DINOv2) and 0.923 (SigLIP), 0.75 needed. On the 48 rows the writer saw, a model trained without each row's two
screens rated the truly generated image the more generated in 45 (DINOv2) and 46 (SigLIP); the writer picked it in 16,
and the models agreed with the writer's pick in only 17 and 18.** (`runs/c043/result.json`)

**What it changes.** C-035 to C-037 found that the writer can't tell the generator's patterns from real ones and leans
the wrong way; this card finds that a model can, nearly every time, on the very images the writer saw. So the earlier
picks say nothing about the designs looking real, and the writer's cue and the models' run opposite ways. What the
models see isn't settled here: a mask made from a photograph carries the camera (perspective, lens, how carved stone
records) and a mask drawn by the generator doesn't, and grouped folds keep the models from learning particular screens
but not from learning that difference (T-054).

**Claim:** shown the same black-and-white masks, a linear model on DINOv2 or SigLIP features tells the generator's
jalis from real ones at 0.92 to 0.93 (grouped by screen), and picks the generated one in 45 to 46 of the 48 rows the
writer picked 16 of; whether its cue is the design or the photograph is the next question.

**Changes made:** `tools/jali_probe.py`; `requirements-models.txt` (scikit-learn); `runs/c043/result.json` (the crops
stay local); `threads.md` (T-052 answered, T-046 noted, T-054).

**Closed:** 2026-11-23

---

## C-042 · Can an open image-to-3D model rebuild a jali, its openings cut through and its depth, from one photo?

**Status:** closed
**Opened:** 2026-11-23

**1. Where we are.**
The arc's 3D step builds a jali by grammar: the generator's openings cut through a slab of measured depth. The North
Star rules out building what an open model already does well enough, once measured; this is that measurement, fourth
of six trials (T-050). TripoSR (stabilityai/TripoSR, MIT) runs here; TRELLIS.2 would need an NVIDIA GPU or uploading
photos to a hosted demo, and isn't tried without the writer's yes.

**2. What we are doing.**
Run TripoSR (its official code, at its marching-cubes resolution of 256, with scikit-image's marching cubes in place of
torchmcubes) on four images, each with everything outside the screen's stone set to grey as its own background removal
would (the stone from C-040's tiled BiRefNet masks): a control, one generated design drawn as front-lit relief, whose
openings are known; and the Met's three readable public-domain jalis. On each mesh: its thin axis (the least spread of
its vertices); its silhouette seen along that axis, compared with the image's openings inside the screen's outline
(intersection over union of the open areas, the best of the eight flips and turns, the outlines matched by their
boxes); and its thickness over its width, against the catalogue's depth over width where listed (met-453343 0.068,
met-453241 0.104).

**3. Why.**
We don't know whether an open model already rebuilds a pierced screen from one photo, which decides whether the 3D
step's grammar build is needed or only an option.

**4. What is affected.**
- `tools/screen_3d.py`, `runs/c042/` (meshes of the control and the Met screens, their silhouettes, the numbers);
  `.vendor-models/` (TripoSR's code, git-ignored); `requirements-models.txt`.

**5. Conclusion.**
- **If** the openings come back (overlap 0.5 or more) on the control and on at least 2 of the 3 Met photos → an open
  model already rebuilds jalis' openings from one photo, and the grammar build must earn its place by what it lets one
  change, not by doing what nothing else can.
- **If** they don't (0.2 or less on all four) → it fills them; pierced pieces need the grammar build.
- **Between** → partial; the card says where.
- **Depth:** within a factor of two of the catalogue's ratio → plausible; else not.

**6. If not done.**
The 3D step is built without knowing whether an open model already does it.

**Limits (known before running):** one model; one view each; the masks for the background are a model's; TripoSR was
trained on objects, mostly not flat screens.

**How it ran.** TripoSR's weights loaded only after renaming its vision encoder's keys from transformers 4.35's names to
transformers 5's (`encoder.layer.N.attention.attention.query` to `layers.N.attention.q_proj`, and so on), checked
strictly: 549 tensors, none left missing or unused but the pooler the encoder no longer has. `rembg`, imported by its
helpers and never called here, was replaced by a stand-in that fails if called. Each mesh took about a minute on the
Mac's GPU.

**Result (2026-11-23): TripoSR fills the openings. Seen along its thinnest axis, each mesh's openings overlap the
image's at 0.000 to 0.007 (0.2 or less on all four, the control included); its meshes are 0 to 1 % open where the
images are 19 to 36 %. Pierced pieces need the grammar build.** (`runs/c042/result.json`)

**What it makes instead.** Not a slab: the meshes are 0.65 to 0.83 as thick as their shorter side, 8 to 12 times the
catalogue's depth over width (met-453343 11.7, met-453241 8.0). Looked at along each of the three axes, the control is
a block about 0.8 by 0.8 by 1.0 whose faces carry a ghost of the pattern (dimples, a few shallow holes, 0.1 to 13 %
open depending on the side) and nothing cut through; the Met screens are solid from every side.

**Claim:** from one photo or one rendered relief, TripoSR returns a solid block 8 to 12 times as deep as a jali, with
none of its openings cut through (overlap at most 0.007), so on this evidence an open model doesn't already do the 3D
step's job for pierced screens. TRELLIS.2 and Hunyuan3D, stronger and not tried here, might do better.

**Changes made:** `tools/screen_3d.py` (TripoSR's checkpoint keys renamed and checked; scikit-image's marching cubes;
the measures); `runs/c042/` (inputs, silhouettes, the numbers; the meshes stay local, the tool remakes them in a few
minutes); `requirements-models.txt`.

**Closed:** 2026-11-23

---

## C-041 · Does taking the shading out of a jali photo keep its bars whole in a mask, and give the stone's own colour?

**Status:** closed
**Opened:** 2026-11-23

**1. Where we are.**
Brightness breaks bars where a carved surface turns into shadow (C-033's unreadable bar widths), and tiled BiRefNet
(C-040) reads the hard photos but agrees with brightness on only 11 of 17, with no reference that is neither. The 3D
build will need each stone's colour without its lighting. Third of six open-model trials (T-049).

**2. What we are doing.**
Run Marigold's intrinsic model for lighting (prs-eth/marigold-iid-lighting-v1-1, OpenRAIL++, here on the Mac's GPU) over
tiles of each of the 19 jali photos (512 px, at its 768 px processing size, overlapping by a quarter, blended with a
raised cosine), keeping the albedo (the surface's colour with the light taken out). Split the albedo into stone and
openings with C-031's reader (brightness, each sample's settings), and apply C-039's three checks unchanged
(agreement with brightness's openings on the 17, 0.85 or more on at least 14; the two left-out screens by eye; the Met
screens' bars). And read each screen's stone colour: the median albedo over its stone, in CIELAB.

**3. Why.**
We don't know whether a photo's shading is what breaks its bars in a brightness mask, or whether an albedo gives stone
colours that a 3D build could use.

**4. What is affected.**
- `tools/screen_albedo.py`, `runs/c041/` (the Met's albedos; the V&A's stay local); `pieces/jali/grammar.md` (stone
  colours, if they separate).

**5. Conclusion.**
- **Masks:** as C-039: **if** the albedo's openings agree with brightness's on at least 14 of 17 and read both left-out
  screens by eye → the albedo is the reader's way in where shading breaks bars, and the two screens rejoin. **If not** →
  shading isn't the only thing brightness gets wrong, or the albedo loses the bars.
- **Bars:** under 0.3 or over 0.6 on the two Met screens, read as C-039 did.
- **Colour:** **if** the marble screens' median lightness (L*) is at least 10 above the sandstone ones', and the red
  sandstone screens' redness (a*) at least 5 above the buff ones' → the albedo separates the three stones, and their
  medians become the build's stone colours. **If not** → its colours aren't usable for that.

**6. If not done.**
Bars stay unreadable under shading, and the build's stone colours stay picked by eye.

**Limits (known before running):** albedo is the model's estimate, with no measured colour to check it against; a tile's
colours can shift from its neighbours'; the materials are the catalogues' words.

**How it ran.** 19 photos in about 25 minutes on the Mac's GPU (about 4.5 s a tile after the first). The model returns
albedo, shading and a residual; its albedo is linear and was turned to sRGB.

**Result (2026-11-23): the albedo is no way into masks, and it doesn't separate the three stones. Its openings agree
with brightness's on 9 of 17 (14 needed); the Met screens' bars read 0.585 and 0.468 (between the two bars, so neither
branch); marble's median lightness is only 1.3 above sandstone's (10 needed), though red sandstone is 7.7 redder than
buff (5 needed).** (`runs/c041/agreement.json`, `met-bars.json`, `colours.json`, `colour-test.json`)

**Why the masks fail.** The model gives the backdrop seen through an opening a surface colour of its own, so openings
stop being dark: vam-O15488 falls to 0.29 and met-453241 to 0.11, the Met screens to 0.54 and 0.56; the clean V&A
panels still agree (0.87 to 0.95). **Why the colours don't separate.** The V&A's buff Agra panels (L* 81.5) come out as
light as the marble screens (81.3); the red sandstone ones (L* 59.7, a* 8.4) stand apart. Whether those panels are that
pale, or lit and photographed to look it, this card can't say.

**Claim:** Marigold's intrinsic albedo, run here over tiles, loses jali openings that brightness keeps (agreement 9 of
17) and puts the V&A's buff sandstone panels as light as marble (L* 81.5 against 81.3); it tells red sandstone from buff
by redness (a* 7.7 apart).

**Changes made:** `tools/screen_albedo.py`; `runs/c041/` (the Met's albedos and stones, the checks, the colours; the
V&A's stay local).

**Closed:** 2026-11-23

---

## C-040 · Does BiRefNet, run in tiles at the photo's own resolution, read fine lattices as well as brightness does?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-039: BiRefNet, run on a 1024 px copy of each photo, reads the white marble and the deep-relief screens brightness
lost, but thickens fine bars and closes small openings, so it agrees with brightness on 11 of 17 screens (14 were
needed); the Met screens' bars read 0.295 and 0.717 on its masks.

**2. What we are doing.**
Run the same BiRefNet (onnx-community/BiRefNet-ONNX) over tiles: squares of 512 px of the photo, enlarged twice to the
model's 1024 px input, overlapping by a quarter, their outputs blended with a raised-cosine weight; then the same three
checks as C-039, unchanged: agreement with C-031's brightness openings on the 17 (intersection over union inside the
openings' hull, 0.85 or more on at least 14), the two left-out screens by eye on a sheet, and the Met screens' bars.

**3. Why.**
We don't know whether C-039's disagreement on fine lattices is the 1024 px copy's doing, which decides whether one
model's mask can serve all 19 screens.

**4. What is affected.**
- `tools/screen_masks.py` (tiled), `runs/c040/`; if both checks pass: `pieces/jali/samples.tsv` (the two left-out
  screens measured on this mask), `measures.tsv`, C-031's ranges recomputed with them (the old kept), and C-034's and
  C-033's readings left as they were (noted).

**5. Conclusion.**
- **If** it agrees on at least 14 of 17 and reads both left-out screens by eye → the tiled mask is the reader's where
  brightness fails; the two screens rejoin C-031's set (19 jalis) and its ranges are recomputed.
- **If** it agrees on fewer → the fine-lattice fault isn't only the copy's size; T-038 stays open.
- **Bars:** under 0.3 or over 0.6 on the two Met screens, read as C-039 did.

**6. If not done.**
Each photo needs the one method that reads it, chosen by eye, and the two screens stay out.

**Limits (known before running):** the same as C-039's; a tile sees only part of the screen, which a model trained on
whole objects may read differently.

**How it ran.** 19 photos in about an hour on the CPU (16.6 s a tile; CoreML compiled for over ten minutes without
finishing and was stopped). The checks are a tool now (`tools/mask_compare.py`). Its first bar reading put the model's
mask on its own copy of the reader while the bar reader used another, and so read brightness's bars again (0.854 and
0.8405, C-036's exact numbers); fixed and reread.

**Result (2026-11-23): agreement with brightness on 11 of 17, as at 1024 px (14 needed); so the fault on fine lattices
isn't only the copy's size, the two screens don't rejoin, and T-038 stays open. The two left-out screens read by eye,
as in C-039. The Met screens' bars differ from one another by 0.870 and 0.852 on the tiled masks (over 0.6).**
(`runs/c040/agreement.json`, `met-bars.json`)

**What moved.** Tiling raised the fine lattices where C-039 had thickened bars (vam-O442441 0.77 to 0.85, met-453344
0.67 to 0.76, vam-O470734 0.78 to 0.80) and lowered some clean panels (vam-O40077 0.90 to 0.83, vam-O40073 0.95 to
0.90); met-453343 (0.69) and met-453241 (0.74) stayed low. Side by side on the fine lattices the tiled masks keep thin
bars and small openings and look at least as right as brightness's; the agreement measure takes brightness as the
reference, and brightness was never checked at a bar's precision there, so where they differ this card can't say which
is wrong (T-038). On the bars: two different methods, brightness and tiled BiRefNet, now read the Met screens' bars as
differing from one another by about 0.85; C-039's 0.295 came from the 1024 px copy smoothing them.

**Claim:** run over tiles at the photo's own resolution, BiRefNet keeps fine bars thin and still reads the marble and
deep-relief screens brightness can't, but agrees with brightness on 11 of 17 screens, the same count as at 1024 px; on
its masks the Met screens' bars differ from one another as much as on brightness's.

**Changes made:** `tools/screen_masks.py` (tiled), `tools/mask_compare.py`; `runs/c040/` (the Met's tiled masks, the
agreement, the bars; the V&A's masks and the sheet stay local).

**Closed:** 2026-11-23

---

## C-039 · Can SAM 2.1 or BiRefNet give a jali photo's openings where brightness can't?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-031's reader splits a photo into stone and openings by brightness. It failed on two of 19 jalis (white marble on a
grey backdrop; a tree screen in deep relief) and on two mashrabiyyas, and C-033 and C-036 found bar widths it reads
dominated by shading (the Met screens' bars differing from one another by 0.85). Second of six open-model trials
(T-048); SAM 3 is gated on the Hub (access granted by its owner to an account) and isn't tried.

**2. What we are doing.**
Run SAM 2.1 (facebook/sam2.1-hiera-large, Apache-2.0, through transformers; prompted with one box round the whole
photo, the best of its three masks taken) and BiRefNet (onnx-community/BiRefNet-ONNX, MIT, through onnxruntime) on the
17 jalis C-031 measured and the 2 it left out, each giving the screen's stone; the openings are the stone's holes.
Compare each with C-031's masks where those were accepted, look at the two hard ones on a sheet, and read the Met
screens' bars with them (C-036's between-bar measure).

**3. Why.**
We don't know whether an open segmentation model sees a carved screen's openings better than brightness does, which
decides whether the screens and bar readings C-031 to C-036 couldn't use can be used.

**4. What is affected.**
- `tools/screen_masks.py`, `tools/screen_measure.py` (a sample can name a model's mask in its settings), `runs/c039/`
  (masks of the Met's photos; the V&A's stay local); `pieces/jali/samples.tsv`, `measures.tsv` and the C-031 ranges if
  the two screens rejoin (the old ones kept).

**5. Conclusion.**
- **Agreement:** a model agrees with brightness where brightness works if its openings overlap C-031's (intersection
  over union, inside the openings' hull) at 0.85 or more on at least 14 of the 17.
- **Hard photos:** a model reads them if its masks for the two left-out jalis pass by eye on a sheet, and C-031's reader
  can measure them.
- **If** a model does both → it becomes the reader's mask where brightness fails, the two screens rejoin C-031's set,
  and C-031's ranges are recomputed (the old ones kept). **If** neither does → T-038 stays open.
- **Bars:** **if** the two Met screens' bars, read on the model's masks, differ from one another by under 0.3 → the 0.85
  was the brightness mask's doing; **if** still over 0.6 → it wasn't.

**6. If not done.**
Marble and deeply carved screens stay out of every measure, and bar widths stay unreadable on photos with shading.

**Limits (known before running):** the agreement is with masks that are themselves brightness's, checked only by eye;
"passes by eye" is the agent's reading, shown to the writer; one prompt for SAM.

**How it ran.** BiRefNet ran from its ONNX file through onnxruntime on the CPU, SAM 2.1 through transformers on the
Mac's GPU, both on all 19 jalis (about nine minutes). C-031's reader took a model's stone mask in place of brightness
(`tools/screen_measure.py`, `segment(..., stone_mask=)`).

**Result (2026-11-22): neither model does both. SAM 2.1, prompted with a box round the whole photo, doesn't give the
screen (0 of 17 at 0.85; overlap 0 to 0.61). BiRefNet agrees with brightness on 11 of 17 (14 needed) and reads both
screens brightness lost, by eye; so as written the two don't rejoin C-031's set and T-038 stays open.**
(`runs/c039/agreement.json`)

**Where each fails.** BiRefNet agrees with brightness at 0.87 to 0.97 on the clean V&A panels and falls to 0.67 to 0.78
on the fine lattices (the two Met sandstone screens, vam-O470734, vam-O442441) and the marble met-453241. Side by side,
the fault on the fine lattices is BiRefNet's: it works on a 1024 px copy, and there it thickens thin bars and closes
small openings. On the white marble screen on grey (met-453261) brightness floods the bars and shadows and BiRefNet
marks only the through-holes; on the tree in deep relief (vam-O472032) brightness opens the whole carving and BiRefNet
opens only the gaps between leaves and birds. Each reads what the other can't (T-053).

**Bars.** Read on BiRefNet's masks, met-453344's bars differ from one another by 0.295 (under 0.3: its 0.84 was the
brightness mask's doing) and met-453343's by 0.717 (over 0.6: not). Split, and both readings are weakened by BiRefNet
thickening fine bars.

**Claim:** BiRefNet, run here from its ONNX file, finds the openings of a white marble screen on a grey backdrop and of
a tree screen in deep relief, both of which brightness can't; at 1024 px it thickens fine bars, so it agrees with
brightness on only 11 of 17 screens. SAM 2.1 with a box prompt doesn't find the screen.

**Changes made:** `tools/screen_masks.py`; `tools/screen_measure.py` (`stone_mask`, `load_stone`, `measure(..., mask=)`);
`requirements-models.txt` (onnxruntime); `runs/c039/` (the Met's masks from both models, the agreement, the bars; the
V&A's masks stay local); `threads.md` (T-048 answered, T-053).

**Closed:** 2026-11-22

---

## C-038 · Can depth and normal models read a jali bar's section and the carving's depth from one museum photo?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
A mask shows what is cut through and nothing of the stone's shape: whether a bar is rounded, bevelled or flat across
its width, and how deep the spandrels are carved, are guesses (T-043), and the 3D build needs both. A look at the field
(2026-11-22) found open depth and normal models on the Hub; this is the first of six to try (T-047 to T-052).

**2. What we are doing.**
Run Depth Anything V2 Small (depth) and Marigold normals v1-1 (surface normals), both local, on (a) a control: three
reliefs rendered from one generated design, each bar given a known section (flat-topped, rounded, bevelled at 45
degrees), lit from the upper left with a little ambient; and (b) the Met's four public-domain jali photos. Across every
bar (sampled at right angles, away from junctions, read by C-031's reader on the mask) read the profile: normalised
depth from edge to edge, and the normal's tilt across it; class each design or photo's median profile as flat, rounded
or bevelled by which of the three known profiles it is closest to.

**3. Why.**
We don't know whether a model reading one frontal photo can see a bar's section at all at this scale, or, if it can,
what section real jalis' bars have.

**4. What is affected.**
- A separate environment for models (`.venv-models`, git-ignored; `requirements-models.txt`), `tools/screen_relief.py`,
  `runs/c038/`.
- If it reads: the bar section the 3D build uses, and `pieces/jali/grammar.md`.

**5. Conclusion.**
- **Control:** a model reads sections if, on all three rendered reliefs, its median profile is closest to the section
  actually drawn.
- **If** a model passes the control → its reading of the four Met photos is the bars' measured section (the card says
  which, per photo, and whether they agree).
- **If** neither passes → one frontal photo at museum resolution can't show a bar's section to these models; the
  section stays a guess, or waits for photos taken at an angle.

**6. If not done.**
The 3D build cuts bars with a guessed section, and the carved relief that masks can't show stays unread.

**Limits (known before running):** the control's relief is rendered, not photographed, so it is easier or harder than a
photo in ways not known; the Met's photos are four, of two kinds of screen; downloads are a few gigabytes of model
weights, kept on this machine.

**How it ran.** Both models ran here, on the Mac's GPU, in their own environment (`.venv-models`,
`requirements-models.txt`); the control and the Met's three readable photos took about a minute each pass. One of the
four Met photos (met-453261, white marble on grey) was skipped, since C-031's reader can't split it (T-048).

**Result (2026-11-22): neither model reads a bar's section from the rendered control. Depth Anything V2 Small read all
three reliefs as flat (1 of 3); Marigold normals read the flat and rounded ones right and the bevelled one as flat (2 of
3), so as written, one frontal picture at this scale doesn't show a bar's section to these models.** Looking at the
maps rather than the numbers: Marigold returned a uniform, camera-facing surface for the flat and the bevelled reliefs
(the bevels' faces drew no response) and normals turning across every bar for the rounded one (`runs/c038/`).

**What the Met photos showed, beyond the rule.** On the real photographs Marigold's normal maps are detailed: bars stand
out as surfaces with faces, the openings as drops. The median profile across bars is nearest the rounded section on all
three (errors 0.127 to 0.179 against flat 0.26 to 0.36). The control never read a flat or bevelled relief as rounded, so
this suggests real bars aren't flat across; but a ridge (two faces meeting along the bar's middle), which the maps look
like to the eye and which the card's three sections didn't include, comes close on the marble screen when added after
the fact (0.136 against 0.127) and not on the others. The control may also be the weak link: rendered from a height map,
with stepped edges, no cast shadows and flat light, it looks less like carved stone than the photos do, and Marigold
reads the photos far more richly. Telling which needs a control that looks like a photograph: a slab cut with a known
section and rendered with real light, which is the 3D build's first step.

**Claim:** read from one frontal picture, neither Depth Anything V2 Small nor Marigold normals told a flat, a rounded
and a bevelled bar apart on a rendered relief (1 and 2 of 3); on three real Met screens Marigold's readings are nearest a
rounded section, which a better control has to confirm.

**Changes made:** `tools/screen_relief.py`; `requirements-models.txt` (the models' environment, `.venv-models/`,
git-ignored); `runs/c038/` (the control's reliefs and every normal map; depth arrays and enlarged crops left out, as the
tool remakes them); `threads.md` (T-047 answered; T-048 to T-052 queued).

**Closed:** 2026-11-22

---

## C-037 · Can the generator compose a screen in real jalis' four layouts, so that whole generated screens can't be told from whole real ones?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-034 found four layouts covering 15 of 19 jalis, with plain borders of 0.13 to 0.17 of the slab's width and arches
rising 0.39 to 0.44 of their width above where they narrow to 95 % (a radius of about 0.55 to 0.63 of the field's
width; the generator's is 0.85). The generator has no border band, moulding or pierced spandrels. In C-035 and C-036 the
writer picked the generated pattern in 12 of 36 rows, below chance, perhaps because a photo's ragged mask edge reads as
"generated" (T-045).

**2. What we are doing.**
Add a `layout` dial to the generator (`none`, the old frame, by default, so earlier designs don't change):
- **A**: a plain margin, the field a rectangle;
- **B**: plain margins at the sides and bottom, a wider one at the top, the field a pointed arch of radius `archRadius`
  (of the field's width), a solid moulding band following the arch, the spandrels solid (their carving is relief, which a
  mask can't show);
- **C**: a plain outer margin, a band of small pierced motifs all round, a plain inner strip, the field a pointed arch
  with a solid moulding, the spandrels pierced with the field's pattern;
- **D**: a thin plain edge, a band of small pierced motifs, a plain inner strip, the field a rectangle.
Margins and arch radius are drawn within C-034's ranges (A margin 0.13 to 0.15; B margins 0.145 to 0.167 and top 0.23 to
0.30, radius 0.55 to 0.63); C's and D's bands, strips and C's radius are read by eye from their three photos and labelled
as guesses. Then one pick in two blocks:
1. **Whole screens:** each of C-034's 14 jalis that have masks (5 A, 6 B, 2 C, 1 D) beside a generated screen of the
   same layout (pattern by C-032's rule, design k for the k-th row, other dials within the ranges), both whole, as masks
   smoothed alike (a blur of 0.15 bar widths before the threshold), scaled to the same height; seven on each side.
2. **T-045's check:** C-036's 12 A rows again, the same crops, with both sides smoothed alike the same way.

**3. Why.**
We don't know whether the generator can compose a screen the way real ones are composed, so that a whole screen gives
no more away than its pattern did, or whether the writer's earlier picks turned on the photos' ragged edges.

**4. What is affected.**
- `engine/core/jali-design.js` (`layout` and its dials), `engine/check/jali-compose.mjs`, `tools/jali_blind.py`
  (`make3`, `score3`), `runs/c037/`; `pieces/jali/grammar.md`, `processes/primitives.md` (`arch-frame`).
- C-032 to C-036's designs stay as they were (`layout` `none`).

**5. Conclusion.**
- **Whole screens:** **if** the writer picks the generated one in 11 or more of 14 (1 in 35 by guessing) → composed
  screens give themselves away; the card records what gave them away. **If** 10 or fewer → whole generated screens can't
  be reliably told from real ones, at the level of a mask.
- **T-045:** **if** the smoothed rows score 6 or more of 12 (C-036's same rows: 4) → the photos' ragged edges were the
  cue that turned the writer's picks below chance. **If** 4 or fewer → the cue is elsewhere. **5** → inconclusive.

**6. If not done.**
Generated screens stay one pattern in a box, the largest difference the writer saw, and the earlier picks stay hard to
read.

**Limits (known before running):** one judge, who has seen these real screens and C-036's crops before; layouts C and
D rest on three screens, their bands and strips read by eye; carving in relief (B's spandrels, every moulding) is
invisible in a mask; the generator has no rosettes at more than one size, which both C screens have.

**How it ran.** The generator's `layout` dial draws A to D (`runs/c037/look/`); `none`, the default, leaves every earlier
design as it was (checked: the same stone). Its own `margin` (the empty space round the slab) first collided with
layout A's plain margin, renamed `plain`. Each generated screen took its real partner's slab proportions, so the shape
of the slab gave nothing away. Before the page was shown, the whole real masks still had their photographed outlines
(chipped, skewed, the page showing at their corners) against the designs' clean rectangles; both were redrawn as their
bounding rectangle with anything outside the slab in stone, the same pairs and sides kept.

**Result (2026-11-22): whole screens, 3 of 14 picked (11 needed to say they give themselves away): whole generated
screens, composed in real jalis' layouts, can't be reliably told from whole real ones as masks. T-045: the smoothed
pattern rows, 4 of 12, the same as before smoothing: the photos' ragged edges weren't the cue.** (`runs/c037/result.json`)

**What the picks now measure.** 3 of 14 is below chance (about 1 in 35 by guessing, one-sided), and with C-035 and
C-036 the writer has picked the generated one in 19 of 62 rows, where guessing gives 31 (about 1 in 600). The rows show
how: the writer picked the left image in all 7 whole-screen rows and all 6 pattern rows where the real screen was on the
left, and in 3 of 7 and 4 of 6 where the generated one was. The writer reliably takes the real screen for the generated
one. A reading, untested: real screens carry more irregularity at the scale of several repeats (rows that bow, spacing
that wanders, a photo's perspective) than the generator's jitter and drift, and the writer reads that as "where we are
periodically adding chaos" (C-036). With one judge whose cue runs backwards, these picks say the generator's designs
don't stand out; they can't say the designs look real (T-046).

**Claim:** shown as masks, whole screens composed by the generator in the four layouts real jalis use were picked out
in 3 of 14 rows, and smoothing both sides' edges left the pattern rows where they were (4 of 12). Over three picks one
judge took real jalis for generated ones in 43 of 62 rows.

**Changes made:** `engine/core/jali-design.js` (`layout`, `composeLayout`, `LAYOUT_DEFAULTS`), `engine/check/jali-compose.mjs`,
`tools/jali_blind.py` (`make3`, `score3`), `runs/c037/`; `pieces/jali/grammar.md`, `processes/primitives.md`
(`arch-frame`), `threads.md` (T-045 answered, T-046).

**Closed:** 2026-11-22

---

## C-036 · Do bars cut one by one, from uneven stone, and worn by time, make generated jalis harder to tell from real ones?

**Status:** closed
**Opened:** 2026-11-22 (drafted at C-035's opening from the writer's note; fields 2 to 6 written now)

**1. Where we are.**
How much bars differ from one another, each read by its median width (a check before C-035, 2026-11-22):

| What's compared | How much bars differ from one another |
|---|---|
| The generator's exact designs | 1 to 6 % |
| The clean 19th-century V&A panels | 5 to 14 % |
| The two 16th-century Met screens | about 85 % |

The two Met screens stood in buildings for centuries, which fits the writer's point that time wears them further. It
isn't proof: they also have the finest bars in the smallest photos, which inflates the reading. Along a single bar the
clean real ones are fairly even (2 to 6 %). The generator's `hand` dial varies width smoothly across neighbouring bars;
at its strongest it reaches about 9 % between bars. C-035: shown as blurred masks of five repeats, the writer picked the
generated one in 5 of 12, at chance, so this card's pick must show more.

**2. What we are doing.**
Give the generator three new dials and run one blind pick that holds both generators:
1. **Cutting** (`barSpread`): every line between two meeting points gets its own half-width, drawn round the bar's
   (a normal spread, clipped at 2.5 spreads). Set so the octagram's bars differ from one another as much as the median
   of the V&A's nine 19th-century Agra panels (vam-O400xx), read the same way.
2. **The stone** (`bedding`, a hypothesis): horizontal layers, softer and harder, so wear comes in bands; 0.5 by default,
   acting only through age.
3. **Age** (`age`, 0 to 1, a guess labelled as one): every edge retreats by up to a quarter of a bar at age 1, more
   near the top than the bottom, more in soft layers, unevenly along the edge; stone corners round with it. Read on the
   octagram against the two Met screens' between-bar spread, to say what age they correspond to, if any.

The pick: 24 rows, each a generated design beside a real jali. Twelve rows (A) hold C-035's 12 designs as they were;
twelve (B) hold the same 12 designs redrawn with `barSpread` as set and `age` drawn evenly from 0 to 1 (seed 36). The real
jalis are C-035's 12, each shown twice from different places (A round the field's centre, B two repeats up and left).
Each crop is eight repeats square (or the largest that fits, the generated crop cut to the same number of repeats as
its real partner), scaled to 480 px, blurred only by 0.8 px to remove the photo's pixel noise, and thresholded; solid
dark, open light. Within A and within B, the generated design is on the left in six rows and on the right in six; the
24 rows are shuffled together (seed 36).

**3. Why.**
We don't know whether uneven bars and wear are part of what tells a jali from a generated one once a picture shows
enough to see them.

**4. What is affected.**
- `engine/core/jali-design.js` (`barSpread`, `bedding`, `age`), its calibration (`engine/check/jali-age.mjs`), the
  between-bar reading in `tools/screen_hand.py`, the pick in `tools/jali_blind.py`; `runs/c036/`.
- `pieces/jali/grammar.md`, `processes/primitives.md` (`carving-errors`); C-035's designs stay as they were.

**5. Conclusion.**
- **If** the writer picks out B's generated designs at least 3 fewer times than A's → bars cut one by one and worn make
  generated jalis harder to tell from real ones, at this level.
- **If** B is picked out as often as A, or more → they don't help, or the way they're drawn gives the designs away; the
  card records what the writer saw.
- **Between** (1 or 2 fewer) → inconclusive with one judge and 12 rows each.
- And for each of A and B: 10 or more of 12 means that generator's designs give themselves away at this level.

**6. If not done.**
Every generated bar stays as even as the next, and the writer's point about stone and time stays untested.

**Limits (known before running):** one judge, who has now seen these real screens in C-035 too; the age model and the
bedding are guesses, and the age scale's top is a guess; real crops still carry some of a photo's shading in their edges.

**How it ran.** The calibration on the octagram, with the generator's other defaults, found its bars already differing
from one another by 0.23 (the V&A's nine Agra panels: median 0.067), and per-bar spread only raises it (0.29 to 0.38 at
0.15 to 0.3); read one dial at a time, the cause is C-033's jitter (0.17 alone, 0.18 at half), which collapses small
openings and merges bars into knots (`runs/c036/spread.json`, `real-bars.json`). So the rule set `barSpread` to 0, and
the pick tested age alone. Age moved the reading away from the Met screens' 0.85, not towards it (0.23 at age 0 to 0.11
at age 1: wear opens the knots up), so no age matches them; either their reading is the photographs', or real
weathering is patchier than this model. The pick builder first let a generated crop show fewer repeats than its real
partner (up to 3.6 fewer) where a design's openings were large; fixed before the page was shown, so each row shows the
same repeats on both sides (within 0.03; 2.2 to 8 repeats, where fields allowed).

**Result (2026-11-22): the writer picked the generated one in 4 of 12 rows with C-035's designs (A) and in 3 of 12 with
the same designs worn by age (B). One fewer is inconclusive by the card's rule, and neither gives itself away.** The
writer: "I can identify where we are periodically adding chaos ..." (`runs/c036/result.json`).

**Below chance, which the rule didn't ask about.** 7 of 24 overall, where guessing gives 12 (about 1 in 30 by chance,
one-sided); with C-035's 5 of 12, 12 of 36. The writer took the real screen for the generated one in 17 of 24 rows. A
likely reason, untested: a real crop's mask keeps its photograph's ragged edges, the designs' edges are clean with a
gentle wobble, so the writer's cue for "generated chaos" picks out the real ones. Until a pick tests that (the real
crops' edges smoothed alike, say), these picks say the generated patterns aren't picked out, not that they look real.

**Claim:** with eight repeats shown and the generated design on each side equally often, the writer picked the
generated jali in 4 of 12 rows and its aged version in 3 of 12; age, as modelled, made no difference that one judge and
12 rows can show. C-033's jitter makes generated bars more uneven from one another than real 19th-century panels'.

**Changes made:** `engine/core/jali-design.js` (`barSpread`, `age`, `bedding`, all 0 by default except `bedding` 0.5,
which acts only through age), `engine/check/jali-age.mjs`, `engine/check/jali-blind2.mjs`, `tools/screen_hand.py`
(`between_bars`), `tools/jali_blind.py` (`make2`, `score2`), `runs/c036/`; `threads.md` (T-044, T-045).

**Closed:** 2026-11-22

---

## C-035 · Can the writer tell the generator's patterns from real jalis' when the photograph, the labels and the frame are taken away?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-033 gave the generator real jalis' measured irregularity (meeting points off by 0.048 of a lattice step, drifting
0.16 over three), and the writer, looking at a labelled sheet of designs beside a real screen, finds it harder to tell
which is real. C-032 designed a blind pick for this and never ran it, because its designs failed the measuring first.

**2. What we are doing.**
Run C-032's blind pick on the generator as it is now: 12 pairs, each a generated design and a real jali, shown as
masks (solid dark, open light), cropped to five repeats round the field's centre, scaled so the repeats match, blurred
and thresholded alike, left and right at random, no labels; the writer clicks the one they think was generated. The
generated designs are the first 12 drawn by C-032's rule (continuing past design 24 if needed) that measure inside real
jalis' ranges, with the measured irregularity; the real ones are the 12 of C-031's 15 geometric jalis picked by seed 32.

**3. Why.**
We don't know whether the writer's impression holds when nothing but the pattern is left to judge, and C-036 needs the
number this gives as its starting point.

**4. What is affected.**
- `tools/jali_blind.py`, `engine/check/jali-blind.mjs`, `runs/c035/` (the designs, their measures, the key and the
  result). The pick page and the real crops stay on this machine (`runs/c035/blind/`, git-ignored), since the V&A's
  photos are free for non-commercial use only.
- C-036's starting number.

**5. Conclusion.**
- **If** the writer picks the generated one in 10 or more of 12 (1 in 50 by guessing) → the patterns still give
  themselves away; the card records what the writer says gave them away.
- **If** 9 or fewer → at the level of the pattern (as masks, five repeats, no frame) the writer can't reliably tell
  generated from real.
- Either way the count is C-036's starting point.

**6. If not done.**
The writer's impression stays unmeasured, and C-036 can't show whether uneven bars help.

**Limits (known before running):** one judge, who has seen these real screens on earlier sheets and may recognise them;
the generator's six tilings don't include the girih rosettes of some real screens, so a pattern's family may give it
away apart from how it is drawn; masks from photographs keep some of a photo's noise after the blur and threshold.

**How it ran.** The first 12 of C-032's rule to measure inside real jalis' ranges, with the measured irregularity, were
designs 1, 2, 7, 11, 12, 13, 16, 17, 20, 22, 26 and 27 (12 of the first 36). Before the page was shown, the 24 crops were
looked over for processing faults; two looked odd (a solid blob, merged openings) and both were what their source is
(the real screen's solid surround of its door; the generator breaking some bars at the measured jitter and drift in
design 22), so neither was changed. The scoring script first wrote the right-hand image's name and the pick's
correctness to one field; fixed and rescored from the unchanged key.

**Result (2026-11-22): the writer picked the generated one in 5 of 12; 10 were needed to say the patterns give
themselves away. At the level of the pattern (masks, five repeats, no frame) the writer can't reliably tell generated
from real.** The writer: "Some results are GENUINELY hard to tell as generated or not, or just masks of actual original
pictures, like (6), (7), (10)" (6 and 10 picked right, 7 wrong). In 7 rows the writer took the real screen for the
generated one, including both 16th-century Met screens and vam-O167205's sixteen-point rosette, which the generator
can't draw. Design 22's broken bars didn't give it away: the writer took the real screen in that row for the generated
one (`runs/c035/result.json`).

**The sides weren't balanced.** Seed 35 put the generated design on the left in 10 of 12 rows (about 1 in 25 by chance),
and the writer picked the right in 9 of 12, so a judge who always picked left would have scored 10 and one who always
picked right 2. Split by side, the writer picked left in 3 of the 10 rows with the generated on the left and in 0 of the
2 with it on the right: no sign of telling them apart either way, but the next pick fixes six on each side by design.

**What it changes for C-036.** At this level the count is already at chance, so uneven bars and age can't show as an
improvement in the same test: they live in the stone's surface and edges, which a blurred five-repeat mask hides. C-036's
pick has to show more (more repeats, no blur, or the stone itself), with C-035's generator in the same pick as its
baseline.

**Claim:** shown as black-and-white masks of five repeats, with the photograph, the frame and the labels taken away, the
generator's jalis, drawn with real jalis' measured irregularity, couldn't be told from real ones by the writer: 5 of 12
picked right, where guessing gives 6. One judge, unbalanced sides; the pattern only, not the stone, the light or the
composition.

**Changes made:** `tools/jali_blind.py`, `engine/check/jali-blind.mjs`, `runs/c035/` (the candidates' recipes and
measures, `inside.json`, `result.json`; the pick page and its real crops stay local in `runs/c035/blind/`).

**Closed:** 2026-11-22

---

## C-034 · What is a jali's composition beyond its pattern, and do a few layouts cover most real screens?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-032's designs are one repeat clipped by a frame, and C-033 gave them a measured hand; next to a real screen they still
lack its composition: the Met's red sandstone jali has a border band of diamonds, a moulded arch, spandrels and rosettes
among smaller stars (`runs/c033/look/sheet.jpg`). The generator has no layer for any of that.

**2. What we are doing.**
Read the composition of C-031's 19 jalis (the 17 measured and the 2 whose masks failed, since composition is read from
the photo, not the mask) into `pieces/jali/composition.tsv`: by eye, each with its reason, the border (none, plain,
patterned with a band of its own), the field's outline (rectangle, pointed, cusped or multifoil arch), an arch moulding
(a band following the arch), the spandrels (plain, carved, pierced), the field's layout (one repeat, two or more panels,
a central medallion, rosettes at more than one size), how the pattern meets its frame (cut, or fitted with whole units),
and whether the whole is mirror-symmetric about its vertical axis; and by code, from the masks where they exist, the
border's width over the field's width and an arch's rise over its width.

**3. Why.**
We don't know whether real jalis share a few layouts that a grammar can name, or whether each is composed freely, and
the generator's next layer depends on which.

**4. What is affected.**
- `pieces/jali/composition.tsv`, `tools/screen_compose.py`, `runs/c034/`; `pieces/jali/grammar.md` (the composition
  layer, its types and proportions); T-039 (the centred rosette), T-041.
- The next card: the generator's assembly layer, built from what this one finds.

**5. Conclusion.**
- **If** at most four layouts (a layout: border, outline, moulding, spandrels and field together) cover at least 15 of
  the 19 → the grammar's composition layer is those layouts, with their measured proportions, and the next card draws
  them.
- **If** they don't → real jalis are composed more freely than a few named layouts allow; the composition layer is a
  set of rules for splitting a frame (a shape grammar: border, field, panels, medallion), and the next card writes those
  rules instead.
- Either way, the border's width and the arch's rise give the layer its ranges.

**6. If not done.**
Generated screens stay one pattern in a box, the largest difference the writer sees from real ones.

**Limits (known before running):** the reading is by eye, by the agent, with a reason for each row; 13 of the 19 are
one group of 19th-century V&A panels from Agra, which may share a workshop's habits; most are panels made to be seen
alone, not screens still in a building.

**Result (2026-11-22): four layouts cover 15 of the 19, exactly the bar, so the composition layer is those four; the
result is fragile, since one row read the other way would move it to 14 or 16.** (`pieces/jali/composition.tsv`,
`runs/c034/proportions.json`.)

| Layout | What it is | Jalis | Margin over the slab's width | Arch |
|---|---|---|---|---|
| A | plain wide border, rectangle, one repeat cut by the frame | 5 | 0.13 to 0.15 (one skewed photo 0.07) | |
| B | plain border, pointed arch with a finial and a band following it, spandrels carved in relief, one repeat | 7 | 0.145 to 0.167 at the sides and bottom, 0.23 to 0.30 at the top | rises 0.39 to 0.44 of its width above where it narrows to 95 % |
| C | a pierced band of small motifs between plain margins, a moulded pointed arch, pierced spandrels, rosettes at more than one size | 2 | 0.04 to 0.08 outside the band | |
| D | a band of small motifs round a rectangle, one fine repeat | 1 | 0.02 outside the band | |
| own | a centred sixteen-point medallion; a mirrored floral arabesque; a tree under a cusped arch; a repeat with a small door cut in it | 4 | | |

Every one of the 19 is mirror-symmetric about its vertical axis. 14 cut their repeat at the frame; 5 fit whole units or
are composed on the centre.

**What it changes.** The generator's arch is too tall: its radius, 0.85 of the field's width, rises 0.57 by the same
measure, and real B arches need a radius of about 0.55 to 0.63. Layout B is 6 of one V&A series and one Gujarat screen,
so its proportions may be a workshop's. The four screens of their own are the composed kind (a medallion, an arabesque,
a tree): the shape-grammar branch is still needed for them, later (T-033, T-039).

**Claim:** of 19 museum jalis, 15 follow four layouts (a plain rectangle; a moulded pointed arch with carved spandrels;
a pierced border with pierced spandrels; a patterned band round a rectangle), with plain borders of 0.13 to 0.17 of the
slab's width round the first two; the other 4 are composed on their centre and follow no layout.

**Changes made:** `pieces/jali/composition.tsv`; `tools/screen_compose.py`; `runs/c034/proportions.json`;
`pieces/jali/grammar.md` (the composition layer).

**Closed:** 2026-11-22

---

## C-033 · How irregular are real jalis, and can the generator's carving errors be set from them?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-032's designs are exact; the writer reads them as "very symmetrical, very geometric". The generator now has five
carving errors as dials, all zero by default (`drift`, `jitter`, `hand`, `round`, `wear`), and the one amplitude guessed
so far, a tool radius of 0.6 of a bar, rounded eight-point stars into blobs.

**2. What we are doing.**
Measure five irregularities on C-031's 17 jali photos, with a reader (`tools/screen_hand.py`) calibrated on the
generator's own designs:
1. **bar width's spread**: the coefficient of variation of bar width along the skeleton's loops, away from junctions
   (for `hand`);
2. **jitter**: how far a junction sits from where one lattice step from another junction puts it, after removing a
   linear trend (the photo's perspective), in lattice steps (for `jitter`);
3. **drift**: the same over three steps, less what jitter explains (for `drift`);
4. **corner radius**: the radius of a circle fitted to each corner of the main openings, over the bar's width (for
   `round`);
5. **edge roughness**: how far an opening's edge strays from itself smoothed over half a bar, away from corners, over
   the bar's width (for `wear`).
And, as a check on all of them together, the spread of the main openings' areas after a linear trend.

The calibration: three exact designs (octagram, hexagram, honeycomb cells), each drawn again with one dial at a time at
three levels (drift 0.03, 0.06, 0.1; jitter 0.01, 0.02, 0.04; hand 0.2, 0.4, 0.6; round 0.2, 0.4, 0.6; wear 0.1, 0.2,
0.3): 48 designs, the reader's response to each dial fitted as a line per measure.

**3. Why.**
We don't know how irregular real jalis are, so the generator's carving errors are guesses, and a guess already
overshot.

**4. What is affected.**
- `tools/screen_hand.py` and its calibration (`engine/check/jali-hand.mjs`), `runs/c033/`.
- `engine/core/jali-design.js`: `DESIGN_DEFAULTS` for the five dials become the real jalis' medians where measured
  (C-032's 24 designs pinned at zero so they stay as they were); `pieces/jali/grammar.md` and `README.md` (the hand's
  ranges); `processes/primitives.md` (`carving-errors`).

**5. Conclusion.**
- **Calibration:** a measure can set its dial if its reading rises with that dial at every level, in all three designs.
- **Seen:** a real jalis' median is seen if it is above the exact designs' highest reading by at least half the step
  the dial's lowest level adds (averaged over the three designs).
- **If** a measure calibrates and its median is seen → the dial's range is the real jalis' 10th to 90th percentile read
  back through the calibration, and its default the median.
- **If** it calibrates but isn't seen → these photos can't show that irregularity; the dial stays at zero and the card
  says how small it must be.
- **If** it doesn't calibrate → that reader can't set its dial; recorded.

**6. If not done.**
The generator's hand stays guessed, and the next guess may overshoot as the first did.

**Limits (known before running):** a photo adds its own irregularity (lighting across a bar moves the threshold;
carving and shadow roughen the mask), so real readings are upper bounds on the stone's. Drift can't be told from a
photo's distortion beyond what a linear trend removes. The calibration covers three designs.

**How it ran.** The reader was fixed three times on the calibration before any real jali was read (all on designs whose
answer is known): the autocorrelation's nearest peaks were near-periods (0.2 to 0.5) rather than the lattice (0.97 to
1), so steps landed on the wrong kind of junction; corners were read where octagons turn 45 degrees, so the radius
measured the angle; steps of three repeats that landed outside the field found the wrong junction, so an exact design
read drift 0.074. Run 1 of the calibration is kept (`runs/c033/calibration-run1.json`).

**Result (2026-11-22): the photos show jitter and drift, and the generator now carries them: jitter 0.048 and drift
0.16 lattice steps by default (medians of 10 jalis, read back jointly). Bar width's spread is seen but can't be read
back from these photos; edge roughness is not seen; corner radius doesn't calibrate.**

| Measure (dial) | Calibrates | Exact designs | Seen above | Real jalis: 10th, median, 90th | Read back |
|---|---|---|---|---|---|
| bar width's spread (`hand`) | yes | 0.069 | 0.093 | 0.106, 0.316, 0.765 (17) | 2.9 alone: not applied |
| jitter (`jitter`) | yes | 0.008 | 0.018 | 0.018, 0.082, 0.142 (14) | jointly 0, 0.048, 0.075 |
| drift (`drift`) | yes | 0 | 0.006 | 0, 0.087, 0.179 (10) | jointly 0, 0.16, 0.38 |
| edge roughness (`wear`) | yes | 0.047 | 0.055 | 0.027, 0.039, 0.063 (16) | not seen |
| corner radius (`round`) | no: hexagons have no sharp corners | 0.40 | | 0.16, 0.24, 0.45 (17) | |

Jitter and drift are read back together because each raises the other's reading (drift at 0.1 reads as jitter 0.04,
the same as jitter at 0.02 to 0.04); alone, the median jitter would read 0.065. Ten jalis have both readings: three
arched V&A panels read no drift, and the large, dense screens read 0.15 to 0.39, where a photo's perspective beyond a
linear trend weighs most, so drift is an upper bound.

**Where the card's rule was not followed.** Field 4 said each measured median becomes a default. Bar width's spread
reads back as `hand` 2.9, five times the calibration's top level and enough to remove the bars; the reading is
dominated by the photographs (relief and shading break bars up in the mask), and wear, which also raises it, isn't
seen. `hand` stays at 0.15. Edge roughness reads below the exact designs' floor because the photos' bars span more
pixels than the designs', so roughness in bar widths isn't comparable across the two: `wear` stays 0, and what the
photos show is that it is below what this reader can see at their resolution.

**Claim:** in 10 real jalis, meeting points sit off a regular lattice by up to about 5 % of a repeat each, and the
pattern wanders by up to about 16 % of a repeat over three repeats (medians; upper bounds, since a photo adds its own
distortion). The generator draws designs that way by default now, and C-032's designs keep their exact hand.

**Changes made:**
- `tools/screen_hand.py`, `engine/check/jali-hand.mjs` (the 48 calibration designs), `runs/c033/` (calibration, real
  readings, result, and `look/`: three directions exact and with the measured hand beside a real screen).
- `engine/core/jali-design.js` (defaults `drift` 0.16, `jitter` 0.048); `engine/check/jali-design.mjs` and
  `runs/c032/hand-sketch.mjs` pin C-032's zeros (its 24 designs and 8 directions redraw with the same geometry).
- `pieces/jali/grammar.md`, `pieces/jali/README.md`, `processes/primitives.md` (`carving-errors`), `threads.md`.

**Closed:** 2026-11-22

---

## C-032 · Can a generator built from a tiling's symmetry and C-031's measured ranges make new jali designs that measure, and read, like real ones?

**Status:** closed
**Opened:** 2026-11-22 (drafted with C-031; fields 2, 4 and 5 rewritten at opening with what C-031 found)

**1. Where we are.**
C-031 measured 17 jalis: geometric ones are open 0.36 to 0.60, bars 0.31 to 0.89 of an opening, 2.9 to 4.8 openings
deep (4 with a depth), and of two kinds, bars crossing in pairs and cells (`pieces/jali/README.md`). No proportion sets
a jali apart from other pierced screens, so there is no jali test to pass; the blind pick carries the claim.

**2. What we are doing.**
Write `engine/core/jali-design.js`, a generator in layers:
- a **frame**: rectangle, pointed arch, or cusped arch, with a solid border;
- a **tiling** whose symmetry the design takes: square (4.4.4.4), hexagons (6.6.6), octagons and squares (4.8.8),
  dodecagons and triangles (3.12.12), dodecagons, hexagons and squares (4.6.12), hexagons and triangles (3.6.3.6);
- a **construction**: strands (Hankin's method: from the middle of each edge, two rays at a contact angle, each
  stopping where it meets its neighbour's) or cells (the tiling's own edges);
- the **cut**: stone within half a bar of the lines (`line-cut`, C-031), the bar set from a target bar over opening
  through the lines' distance field;
- the **hand**: bars that vary a little in width along their length;
- the **thickness**, as a share of the opening, for building.

Then draw 24 designs with dials drawn inside C-031's ranges (design k: cells when k is a multiple of 4, strands
otherwise, matching the quarter or so of real geometric jalis that read as cells; tiling k mod 6; contact angle 35 to
80 degrees; bar over opening 0.31 to 0.89; hand 0 to 0.4; frames alternating rectangle and pointed arch, every sixth
cusped), measure them with C-031's reader, and pair designs 1 to 12 with 12 of C-031's 15 geometric jalis (chosen by
seed 32) for a blind pick.

**3. Why.**
We don't know whether designs drawn this way, inside the measured ranges, measure like real jalis, or whether a person
who doesn't know which is which can tell them apart.

**4. What is affected.**
- `engine/core/jali-design.js`, its check (`engine/check/jali-design.mjs`), a command line (`engine/jali-design.mjs`:
  dials in; PNG, SVG and the recipe out); `pieces/jali/grammar.md`; `processes/primitives.md` (Hankin's rays, the
  tilings, the frames); `runs/c032/`.
- Not in this card, recorded for later: the service and the MCP server gaining the generator; C-028's model and Jali
  Light taking a generated design.

**5. Conclusion.**
- **Measure:** at least 20 of the 24 designs fall inside the geometric jalis' 10th to 90th percentile on open share and
  bar over opening (the dials' ranges), inside the real jalis' whole range on openings per junction (0.50 to 1.72; a
  result of the construction, not a dial), turn by 2, 4 or 6, and have a largest star of 3 to 10.
- **Blind pick:** 12 pairs, a design and a real jali, both as masks (solid dark, open light), cropped to five repeats
  round the field's centre, scaled to the same repeat, blurred and thresholded alike, so the judge sees the design and
  not the photograph. The judge (the writer, not a model) says which of each pair was generated.
- **If** both hold and the judge picks out fewer than 10 of 12 → the generator makes jalis, and the next piece is
  written in the same form.
- **If** the designs measure inside but are picked out (10 or more of 12; 1 in 50 by chance) → the numbers miss what
  makes a jali; the card records what the judge saw.
- **If** fewer than 20 measure inside → the construction doesn't reach the real range; the card names the layer.

**6. If not done.**
The engine's jalis stay three fixed lattices, and nothing can make a new one.

**Limits (known before running):** the real masks come from photographs of carved stone and the designs from exact
geometry; blurring and thresholding both alike evens their edges but not everything a photo carries (wear, a chipped
bar). C-031's ranges rest on 15 geometric jalis, 13 of them from one group of V&A panels. The contact angle has no
measured range.

**Result (2026-11-22): 9 of 24 designs measure inside real jalis' ranges; 20 were needed. The construction doesn't
reach the real range, and the layer that fails is the cut.** By measure: open share fails in 11 designs, bar over
opening in 9, openings per junction in 4, the largest star in 5 (12 points, above real jalis' 10), turning in none
(`runs/c032/result.json`). Open share isn't a dial: the bar is set from a target bar over opening, and 10 designs came
out less open than the middle 80 % of real jalis, all four on 3.12.12 at 0.20 to 0.29 (its dodecagons and tiny
triangles can't open further at these bars). In 10 designs the bar the reader finds is more than a quarter off its
target, mostly where thick bars fill a tiling's small faces (4.6.12 cells: 0.50 asked, 0.19 read), so the dial doesn't
yet control what it names. The blind pick wasn't run: it belongs to the first two branches.

**The writer's reading** of the designs, before any pick: "very symmetrical, very geometric", without the historical,
in-place touch of the photographs. Sketches on one design (`runs/c032/hand-sketch/`, amplitudes guessed) put what is
missing in order: the composition of a real screen (a border band, a moulded arch, rosettes at more than one size), the
stone in light (rounded bars lit from one side, openings in shadow; a 2D relief made muddy domes), and, smallest, the
hand. The carving's errors (drift, jitter, uneven bars, the tool's radius, wear) are now dials, at zero by default, to be
measured rather than guessed: a first guess at the tool's radius turned the stars into blobs.

**Claim:** a generator built on six tilings, Hankin's strands and cells, with dials drawn inside C-031's ranges, puts 9
of 24 designs inside real jalis' measured ranges; its cut doesn't control open share, and its designs read to the
writer as too exact. What comes next is chosen from T-040 (measure the hand), T-041 (the composition), T-042 (the cut)
and T-043 (the bar's section, in light).

**Changes made:**
- `engine/core/jali-design.js` (tilings, Hankin's rays, frames, the cut, the carving's errors), `engine/jali-design.mjs`
  (command line), `engine/check/jali-design.mjs` (the 24 designs by the card's rule, eight directions).
- `pieces/jali/grammar.md`; `processes/primitives.md` (`polygons-in-contact`, `arch-frame`, `carving-errors`);
  `engine/README.md`.
- `runs/c032/` (designs as SVG and recipes, their measures and overlays, the result, the hand sketch and its script;
  the PNG renders are left out, as `engine/check/jali-design.mjs` and `runs/c032/hand-sketch.mjs` remake them).
- Not done, recorded: the service and MCP server gaining the generator; C-028's model and Jali Light taking a design.

**Closed:** 2026-11-22

---

## C-031 · What do real jalis share, measured, and does any of it set them apart from other pierced screens?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
patternbook's jalis are written from the process, not from measured screens. Lumenary's Mughal Jali (eight-point
star, six-point star and lotus lattices as margin functions) and C-028's thick screen (squares, stars, hexagons) run
on proportions nobody has measured; C-028 set the stone half as thick as an opening is wide, a guess (T-030). The
Met's and the V&A's collection APIs list jali screens with height, width and depth: one at the Met, red sandstone,
second half of the 16th century, is 186 x 131 cm and 9 cm deep.

**2. What we are doing.**
Measure 15 to 20 jali screens from the Met's and the V&A's open collections, across the families (star and hexagon
lattices, floral and tree-of-life screens; sandstone and marble; rectangular and arched), and 5 pierced or latticed
screens from other traditions (Chinese lattice windows, European iron grilles) as the control. Each is recorded in
`pieces/jali/samples.tsv` with its source, licence, date, place, material and size. On each, from its photo and its
catalogue entry:

1. **open share**: the openings' area over the area inside the frame;
2. **symmetry**: the repeat's rotation order (2, 3, 4 or 6, the only ones a repeating pattern can have) and whether
   it has mirrors; and the number of points on its largest star, which can be 8, 10 or 12 only locally;
3. **bar over opening**: the median bar width (twice the ridge of the solid's distance transform) over the median
   opening width (twice each opening's largest inscribed radius);
4. **thickness over opening**: the catalogue's depth over the median opening width in mm (the photo's scale from the
   catalogue's width), where depth is listed;
5. **openings per junction**: openings over junctions where three or more bars meet (from the bars' skeleton), in the
   field away from the frame, each opening counted by its top-left point so the window does not bias the count. By
   Euler's formula on one repeat this is (average bar ends per junction) / 2 - 1: 1 where bars cross in pairs, as in star
   patterns drawn as strands; 0.5 where they meet in threes, as in a honeycomb.

The measuring code is checked first on synthetic screens with known numbers: a square grid (open share and bar width
set; four-fold with mirrors; 1 opening per junction), a hexagon grid (six-fold with mirrors; 0.5), a triangle grid
(six-fold; 2) and a pinwheel (four-fold without mirrors). It must read them back within 5 %, symmetry exactly. Every
sample's mask is laid over its photo on a sheet; a sample whose mask fails by eye is left out and listed.

**3. Why.**
We don't know where real jalis sit on these numbers, how far they vary within a family, or whether any number tells a
jali from another pierced screen. C-032's generator needs both: ranges for its dials and a test for its output. And we
don't know whether geometric jalis are strands crossing in pairs, which Hankin's method draws, or cells, which it does
not.

**4. What is affected.**
- `pieces/jali/samples.tsv`, `pieces/jali/measures.tsv`, the measuring code and its check, `runs/c031/` (the sheet).
  Public-domain images are committed; the V&A's (free for non-commercial use) stay local and git-ignored.
- `JALI_DEFAULTS.thickness` and `LATTICES` (C-028), and the defaults of Mughal Jali and Jali Light: recorded against
  the measured ranges either way, and moved inside them if they fall outside (the old values kept as a direction).
- T-030 (its thickness half answered).
- C-032's dial ranges and its test.

**5. Conclusion.**
- **If** on at least one measure the jalis' 10th to 90th percentile excludes at least 4 of the 5 controls → that
  measure is the jali test, and C-032's designs are checked by it.
- **If** no measure does → proportions don't tell a jali from other pierced screens; the pattern itself (its
  symmetry and motif) does, and C-032's designs are checked by family, in a blind pick.
- **If** the geometric jalis read 1 opening per junction (median within 0.1) → they are strands crossing in pairs,
  and C-032 draws them by Hankin's method. **If not** → they are cells, and C-032 draws them from a tiling's faces.
- Either way, each family's 10th to 90th percentile becomes C-032's dial ranges.

**6. If not done.**
Every jali the engine draws keeps guessed proportions, and C-032 has no range for its dials and no test for its
output.

**Limits (known before running):** the museums' screens are a small, uneven set, mostly panels made or collected in
the 19th century, few from buildings still standing. Photos are not always square-on. Depth is not listed for every
piece. Licence notes are not legal advice.

**How it ran.** 561 objects came back from the Met's and the V&A's APIs (`pieces/jali/candidates.json`); 19 jalis and 5
controls were chosen from a contact sheet. The controls are an iron window grille (Spanish), an iron window guard, a
pierced stone window from Egypt (Ramesses III's palace) and a stucco window screen from Iran; no Chinese lattice window
came back with a public-domain image. Masks failed by eye on two jalis (a white marble screen on a grey backdrop; a
tree screen whose carving in shade reads as open) and on three controls (two mashrabiyyas whose openings are a few
pixels, a grating photographed in pieces); the replacements were named before they were measured, and with 4 controls
the rule reads "at most one inside", as "at least 4 of 5" did. So: 17 jalis (15 geometric, 2 floral; 8 rectangular, 9
arched) and 4 controls. The reader was rebuilt in seven steps before it read back every synthetic screen, three of them
added along the way (eight- and twelve-point star slabs, a twelve-petal rosette); each step is in
`runs/c031/readback-notes.md`. One change came after the real screens were measured: run 1 (kept,
`runs/c031/measures-run1.json`, `result-run1.json`) let specks in two controls' surfaces set their opening widths.

**Result (2026-11-22): no measure is a jali test.** On every measure, the jalis' 10th to 90th percentile takes in at
least two of the four controls:

| Measure | Jalis, 10th to 90th (median) | Controls (grille, guard, Egyptian window, stucco) | Outside |
|---|---|---|---|
| open share | 0.34 to 0.60 (0.50) | 0.74, 0.79, 0.37, 0.48 | 2 of 4 |
| bar over opening | 0.30 to 0.85 (0.37) | 0.22, 0.18, 0.54, 0.55 | 2 of 4 |
| openings per junction | 0.51 to 1.40 (1.06) | 0.82, 0.79, 1.29, 0.58 | 0 of 4 |
| turns by | 2 to 6 (4) | 2, 2, 2, 2 | 0 of 4 |
| largest star | 3 to 8 (4) | 4, 4, 1, 6 | 1 of 4 |
| thickness over opening (5 jalis) | 2.85 to 4.65 (3.55) | the Egyptian window 2.29 (the only control with a depth) | 1 of 1 |

So, as written: proportions don't tell a jali from other pierced screens; the pattern itself does, and C-032's designs
are checked by family, in a blind pick.

**The symmetry, seen and not tested.** None of the four controls turns by more than a half; 13 of the 17 jalis turn by a
quarter or a sixth. The card's rule, on percentiles, can't count this (four jalis also turn only by a half), so it is a
thread (T-037), not a result.

**Strands or cells.** The geometric jalis' median is 1.06 openings per junction, within 0.1 of 1, so by the rule as
written they are strands. Their spread says the rule's premise, one kind, was wrong: 3 read near 0.5 (bars meeting in
threes: cells), 3 near 0.75, 5 near 1 (strands crossing in pairs) and 4 above 1.15 (hubs where more bars meet). C-032
needs both constructions: Hankin's method for the strands, a tiling's faces for the cells.

**Thickness.** Five jalis with a catalogue depth are 2.7 to 5.1 openings deep (median 3.55); C-028's checks used half an
opening. Whether a catalogue's depth is the pierced field's or the frame's, the records don't say (T-030).

**Run 1, kept.** With opening widths taken as the median by count, the grille's and the Egyptian window's surface specks
made their openings 8.7 and 5.7 px, their bar over opening 2.07 and 5.41, and bar over opening read as the jali test,
all four controls outside. Weighting by area and taking openings under 6 px as stone (the read-back's smallest opening
is 10 px) put both inside. The fix was made after seeing run 1, and it removed a positive result.

**Defaults (field 4).** C-028's checked lattice (openings 24 px, bars 12) is open 0.44 and 0.5 bar over opening, both
inside; its stone, half an opening deep, is far outside. Jali Light's stone depth moved from 4 to 28 (3.5 openings at a
mid-tone opening) and its sun from 15° to 4°, since a stone that deep lets the sun through only near straight on; the
old values are kept as a direction (the dials still reach them), and Jali Light's likeness in C-029's check is 0.987 at
the new defaults (at least 0.5 set). `JALI_DEFAULTS.thickness` (12 px) is left: C-028's checks are about the model's
light at a given thickness, and the measured proportion goes to C-032's dials. Lumenary's Mughal Jali can't reach the
measured depth within its own dial (about 0.45 of an opening at most), and his code is kept as received: recorded, not
moved.

**Limits (after running).** 13 of the 17 jalis are 19th-century V&A panels from Agra; floral jalis are 2 and tree
screens none. Thickness rests on 5. The star reader needs a star at two points: vam-O167205's one rosette of 16, at its
centre, was found once and isn't counted (T-039). The junction degree, a side reading, runs low at many-bar junctions.

**Claim:** measured on 17 museum jalis against 4 other pierced screens, no proportion (open share, bar over opening,
openings per junction, thickness) sets a jali apart; on each, the jalis' middle 80 % takes in at least two of the four.
Geometric jalis come in two kinds, bars crossing in pairs (about one opening per junction) and cells (about one per two
junctions). Real jalis are 2.7 to 5.1 openings deep, about seven times the depth C-028 assumed.

**Changes made:**
- `engine/core/pattern.js` (symmetry folds, line networks cut into bars of one width, stars and rosettes cut from a
  slab), `engine/check/screens.mjs`; `processes/primitives.md` (`symmetry-fold`, `line-cut`, `pierced-slab`);
  `engine/README.md` (the module, two lessons).
- `tools/museum.py`, `tools/screen_measure.py`, `tools/screen_readback.py`, `tools/screen_samples.py`,
  `tools/screen_compare.py`; `requirements.txt` and `.venv/` (numpy, scipy, scikit-image, Pillow).
- `pieces/jali/` (`README.md`, `candidates.json`, `samples.tsv`, `measures.tsv`, the Met's images); `runs/c031/` (the
  synthetic screens, read-backs, measures, results, the Met samples' overlays; the V&A's overlays and the sheets stay
  local, as their photos do).
- `engine/styles/jali-light.js` (defaults), `engine/engine.js` (rebuilt).

**Closed:** 2026-11-22

---

## C-030 · Can a request in words become several very different images through the engine, served over MCP, so that a client can find the right crafts, draw a scene, and get back finished pictures at the sizes a page needs?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
The engine is a service in code (C-029): any of its 223 styles takes an image and dials and gives an image back, the
same every time. The covers on the writer's site were made the way a service would make them, by hand: a scene drawn
for each post as SVG, then printed through a craft chosen for what the piece is about. Nothing yet lets a client (an
agent such as Claude) ask for that in words: find crafts and knowledge that fit, draw the scene, see several very
different results at once, and save the one it wants at the page's size.

**2. What we are doing.**
Write `service/`, an MCP server over the engine, run in headless Chromium so every style runs and any SVG or photo can
be read: tools to find styles and search patternbook's knowledge (atlas, process pages), to render a source (an SVG
scene, an image file, or an earlier result) through a style at a preset size, to explore several very different
styles at once on a contact sheet, and to chain one craft through another. Then use it for one post's cover.

**3. Why.**
We don't know whether picking styles for difference, from 223, gives candidates that are measurably more different
from one another than one style's own variations, while each still carries the scene, fast enough to work with in a
conversation; or whether the server holds the MCP contract a client relies on.

**4. What is affected.**
- `service/` (the server, its renderer page, its check, its README, a `package.json` for Playwright and the MCP SDK);
  `.gitignore`.
- The engine is used as it is; `engine/engine.js` is loaded, not changed.
- `~/code/open-concept-lab/.mcp.json` (not committed there by this card): the server, for the writer's site.

**5. Conclusion.**
With a test client speaking MCP over stdio, from the server's answers alone:
- contract: `tools/list` returns every tool with an input schema; every tool answers a valid call; an invalid call
  (a missing source, an unknown style, a bad size) comes back as a tool error with a message, and the server keeps
  answering;
- difference: `explore` with 8 candidates on one SVG scene returns 8 different styles from at least 5 sections, and
  the median distance between its candidates (mean absolute difference of their 64 x 64 colour thumbnails) is at
  least twice the median distance between 8 seeds of one style on the same scene;
- likeness: each candidate's brightness, blurred to 2 % of its long side, correlates with the scene's at r of at least
  0.4 (median over the 8);
- sizes: every preset comes back at exactly its size (cover 1100 x 770, square 1080 x 1080, portrait 1080 x 1350,
  story 1080 x 1920, card 1200 x 630, banner 1500 x 500);
- determinism: the same render call twice gives identical bytes; the same explore call twice, the same styles and
  identical bytes;
- speed: one render at cover size within 10 s, an explore of 8 within 90 s, on this laptop.
- **If** all hold → we claim *a working MCP image service over the engine, whose explore gives genuinely different
  candidates that still carry the scene*.
- **If** difference fails → picking by section isn't enough to make candidates differ; the card says by how much.
- **If** the contract fails → it is not yet something another client can rely on.

**6. If not done.**
Every cover stays a hand-run session, and nothing outside this machine's sessions can use the engine.

**Limits (known before running):** the server needs Chromium (Playwright's) on the machine. Whether candidates fit a
request's meaning is the client's judgement and the writer's, not measured here; that is a blind pick later. Distance
between thumbnails is a crude measure of difference.

**Result (2026-11-22):** all hold. **A test client speaking MCP over stdio found seven tools, each with an input schema;
every valid call answered; a call with no source, an unknown style, an unknown size and an SVG with no viewBox each
came back as a tool error saying what was wrong, and the server went on answering. An explore of 8 on one drawn scene
(dusk, a moon, a tree, a figure at a lit window) returned 8 styles from 6 sections whose median distance from one
another was 0.316 (mean absolute difference of 64 x 64 colour thumbnails), against 0.033 between 8 seeds of Kantha on
the same scene: 9.6 times, against at least 2 set.** The candidates' brightness follows the scene's at a median r of
0.54 (at least 0.4 set), but not every candidate's: QR Barcode Art (0.07), Sindhi Topi (0.11) and Warli (-0.63, the
scene's tones reversed) generate their own pattern and keep little of the scene. Every preset came back at exactly its
size, Kantha at story size too; the same render twice and the same explore twice gave identical bytes; the explore
took 3.4 to 3.6 s and single renders at cover size 0.24 to 2.4 s.

**After the run:** `explore` gained `min_likeness`, which leaves out styles whose small trial doesn't follow the
source's brightness. It is off unless asked for; the check, rerun with it in place, gives the same numbers.

**Used for one post** (the writer's "Attachment", about walking a road whose length you can't see toward a north star
you fix for yourself): a scene drawn for it (a night road winding into hills, a walker, a broken wall, an eight-point
star; `runs/c030/attachment-scene.svg`); `search_knowledge` brought back the night-sky and ajrak models for "north
star, road, journey"; an explore over the world, Sindhi, South Asian, patternbook's, print and painted sections, with
`min_likeness` 0.3, gave Kente, Whiteboard, Chinese Paper Cut, Jamdani, Manga, Screen Print, Ralli Patchwork and
Halftone (`runs/c030/attachment-explore.png`); covers in Ajrak Baths, Shisha, Kantha and Kashi Tile printed through Jali
Light came back at 1100 x 770 in 1.4 to 2.2 s each. The road, the hills and the star's glow came through every craft;
the small walker and the walls were lost in most, so scenes for crafts are best drawn large and plain
(`service/README.md`).

**Claim:** a working MCP image service over the engine: a client can find crafts and knowledge, draw a scene, see very
different candidates at once (9.6 times as different as one style's own variations) and save finished pictures at the
page's size, the same every time. Whether the candidates fit a request's meaning is the client's and the writer's
judgement, not measured here.

**Changes made:**
- `service/` (`mcp.mjs`, `renderer.mjs`, `page.html`, `knowledge.mjs`, `check.mjs`, `README.md`, `package.json`);
  `.gitignore` (node_modules).
- `runs/c030/` (the check, the explore sheets, the post's scene).
- Outside this repository, not committed: `~/code/open-concept-lab/.mcp.json`, which starts the server for the
  writer's site, and the four covers for "Attachment" in `~/code/open-concept-lab/web/patternbook-out/attachment/`.

**Closed:** 2026-11-22

---

## C-029 · Can the nine process models each take a picture and render it through their craft, behind one stable service (images and parameters in, images out), so that the picture comes through and the service behaves the same every time?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
The engine is one folder: Lumenary's 214 styles take any picture (`engine/styles/`, through `engine/studio.js` in a
browser), and patternbook's nine process models (`engine/core/`: kantha, dye baths, mirror inset, glaze, inlay, thick
screen, supplementary weft, darning, chain stitch, C-019 to C-028) each render a design they are given, not a picture.
The studio's section P is empty. Nothing can be called from Node, or with several images at once, or relied on to
answer the same way twice.

**2. What we are doing.**
Write `engine/service.js`, one contract for every style: the styles, their dials, and `treat(style, images, params)`
returning images, with parameters checked against each style's dials. Write nine styles in `engine/styles/`, each a
picture turned into the plan its craft needs (regions, block cells, a mirror lattice, a tone map at thread scale)
and rendered by its model in `engine/core/`: Kantha, Ajrak Baths, Shisha, Kashi Tile, Parchin Kari, Jali Light,
Jamdani, Phulkari Darning, Aari. Add a command line (`engine/cli.mjs`) over the service for PNG files. Then measure.

**3. Why.**
We don't know whether the models built to read back their crafts can carry a picture through them, or whether the
engine can be called as a service (the same answer every time, any size, any dial, many images) without the studio
page around it. Both decide whether it can be offered to anyone for design work.

**4. What is affected.**
- `engine/service.js`, `engine/cli.mjs`, `engine/png.js`, `engine/core/picture.js`; nine files in `engine/styles/`;
  `engine/sections.js` (section P); the bundle; the studio shows section P.
- `engine/core/` models may gain small hooks (a reflection callback for the mirror, per-cell masks), checked against
  their cards' outputs, which must not change.
- `processes/primitives.md` and the process pages: a pointer to each picture style.

**5. Conclusion.**
On five test pictures (public domain, different subjects), each style at its default dials, from the outputs alone:
- likeness: the output's brightness, blurred to 2 % of the picture's long side, correlates with the input's at r of
  at least 0.5 (median over the five pictures), for each of the nine styles; against a different picture's input, the
  same correlation is at most 0.2 (median over the pairs);
- determinism: the same images, dials and seed give byte-identical outputs, for every style and picture;
- dials: every dial at its minimum, its maximum and its default (and each option of a choice) renders without error
  on one picture; unknown dial names come back listed and unused; values out of range come back clamped and listed;
- sizes: inputs of 40 x 40, 1200 x 300 and 900 x 1600 render, the output's aspect within one pixel of the input's
  and its long side the smaller of the input's and the style's limit; a batch returns one output per image, in order,
  each identical to that image rendered alone;
- speed: at 600 px on the long side, the median time per picture is at most 3 s for each style, in Node on this laptop;
- one door: in a browser, the service gives the same pixels as the studio for all 178 of Lumenary's still styles.
- **If** all hold → we claim *a stable picture service over all the engine's styles, nine of them through
  patternbook's crafts*.
- **If** likeness fails for some styles → those styles don't carry a picture yet; the card names them and why.
- **If** determinism, dials or sizes fail → it is not yet a service, whatever the pictures look like.

**6. If not done.**
The process models stay demos of hand-given designs, and the engine can't be used outside its own pages.

**Limits (known before running):** in Node the command line reads and writes PNG only, and Lumenary's styles need a
canvas, so in Node only the nine run (all of them run in a browser). Likeness by brightness says the picture comes
through, not that it looks like the craft; that is a later blind pick. Five pictures are few.

**Result (2026-11-22):** everything holds except the likeness check's control, which fails as written for five of the
nine styles because the test pictures already resemble each other as much as the bar allowed. **On five NASA pictures
(NASA material is generally not under copyright; a portrait, Earthrise, a rocket on its pad at sunset, the India-Pakistan border at night, Saturn's
rings), each output's brightness, blurred to 2 % of its long side, correlates with its picture's at a median r of
0.94 (Kantha), 0.79 (Ajrak Baths), 0.98 (Shisha), 0.92 (Kashi Tile), 0.90 (Parchin Kari), 0.98 (Jali Light), 0.94
(Jamdani), 0.97 (Phulkari Darning) and 0.80 (Aari), against at least 0.5 set.** Against a different picture the
medians are 0.10 to 0.25; for Kantha, Ajrak Baths, Shisha, Parchin Kari and Jali Light they are 0.205 to 0.254, above
the 0.2 set. The pictures themselves correlate 0.206 with one another (dark skies, subjects in the middle), so a
faithful style can't get under that bar; the control was set without measuring the inputs, and the result is not
changed to meet it. Aari's per-picture likeness is low on two pictures (0.35 on the rocket, 0.40 on the portrait),
where its contour lines carry the edges but not the large areas of tone.

**The service, as set:** every style gives byte-identical outputs from the same picture, dials and seed, for all five
pictures; every dial at its minimum, maximum and default (each option, both states of a switch, two seeds, two
colours) renders without error; unknown dial names come back listed and unused, values out of range clamped and
listed, unreadable ones defaulted and listed; inputs of 40 x 40, 1200 x 300 and 900 x 1600 come out at 40 x 40,
900 x 225 and 506 x 900; a batch of three gives one output each, in order, identical to each alone; the median time
per picture at 600 px is 0.13 to 2.09 s (Shisha and Aari slowest; Aari takes 5.7 s on Earthrise, with its many
contours). In a browser, all 178 of Lumenary's still styles give the studio's exact pixels through the service, and
the nine give the same pixels in the browser as in Node.

**Before the run, from looking at the sheets:** Ajrak Baths first left its middle-tone stars unresisted, so their alum
dyed violet under the indigo; real ajrak resists the alum, and now it does. Kantha first let the cloth dominate; its
rows now close up (and its thread thickens) where the picture is darker, as an embroiderer shades. Ajrak Baths, Kashi
Tile, Jali Light, Jamdani and Aari read the picture's tones after Lumenary's own stretch (`helpers.stretch`), so dark
pictures use the whole range. The model code under them changed only by hooks (the mirror's reflection and thread
colour, kantha's quilting step, three more stones); C-023's, C-025's and C-027's checks give the same outputs.

**Claim:** the engine is a stable picture service over all 223 of its styles (in a browser; the nine in Node too), and
patternbook's nine render any picture through their crafts with the picture coming through (r 0.79 to 0.98). How each
looks against the real craft is a later blind pick.

**Changes made:**
- `engine/service.js`, `engine/cli.mjs`, `engine/png.js`, `engine/picture-style.js`, `engine/core/picture.js`;
  nine styles in `engine/styles/`; `engine/sections.js` (section P); the bundle (`PatternbookEngine.service`).
- Hooks in `engine/core/mirror.js` (`reflect`, `colourOf`), `engine/core/kantha.js` (`quilt`, a group's `weight`),
  `engine/core/inlay.js` (onyx, yellow jasper, mother-of-pearl).
- `engine/check/service.mjs`, `service-browser.mjs`, `service-sheet.mjs`; `engine/check/pictures/` (five NASA
  pictures, credited in `CREDITS.md`).
- `engine/README.md` ("The service", one lesson), `processes/primitives.md`, the READMEs; `runs/c029/`.

**Closed:** 2026-11-22

---

## C-028 · Can a pierced screen be given thickness, so that its walls narrow the sunlight through it, its cast light softens with distance, and its openings show their inner walls when seen at an angle?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found pierced screens covered as flat openings (`sdf-shape`, `lattice-repeat`, `star-rosette-motif`); the light
and shadow a screen's thickness throws is done by an offset lookup of a blurred mask in two models (Mughal jali), and
not shared. Sources (Wikipedia, "Jali"; Metropolitan Museum and V&A catalogue entries; a Daily Art Magazine piece)
describe the jali as a perforated stone screen, its pattern geometric, floral or calligraphic, cut subtractively from
a single block with stencils, drills and small chisels, in sandstone, marble and other materials; the light through it
changes through the day and the seasons, and at Salim Chishti's tomb in Fatehpur Sikri it is made to fall round the
cenotaph.

**2. What we are doing.**
Write `engine/core/jali.js`: a screen as a pattern of openings through stone of a given thickness. Seen from inside,
each opening shows the bright outside where a line of sight passes both faces, and its inner wall (lit or in shade by
the sun's side) where it doesn't. The sun behind it sends light through only where its rays clear both faces, and that
light lands on a wall inside, shifted by the sun's angle and softened by the sun's size with distance, with a faint
glow from the sky. Then read the narrowing, the softening and the inner walls back from the image.

**3. Why.**
We don't know whether one operation, the opening intersected with itself shifted by the thickness along a direction,
used for the sun and for the eye, gives the three things a thick screen does that a thin one doesn't, each readable
from the image.

**4. What is affected.**
- `engine/core/jali.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: a `thick-screen` entry; the process page that covers stone piercing, a pointer.
- The atlas's jali in stone, wood and stucco, and pierced metal lanterns where the same geometry holds.

**5. Conclusion.**
At the defaults, on a lattice of square openings 24 px across between 12 px bars, in stone 12 px thick, from the image
alone (the pattern, its thickness, the sun's and the eye's directions and the wall's distance are the plan, which a
reader knows):
- narrowing: the area lit on the wall, with the sun at 0°, 20° and 40° from the screen's normal, falls as the
  thickness predicts, to within 0.05 of 1, 1 − t·tan 20°/a and 1 − t·tan 40°/a of its area at 0°; with a screen of no
  thickness (the control), it stays at least 0.95 at every angle;
- softening: the cast light's edges are at least twice as wide (10-90 %) on a wall three times as far away; with the
  sun a point (the control), within 10 %;
- inner walls: seen 25° off the normal, each opening shows a strip of its wall t·tan 25° (5.6 px) wide, to within
  0.75 px (median over openings); with no thickness (the control), under 0.5 px.
- **If** all hold → we claim *a thick pierced screen is covered*: the narrowed sunlight, its softening, and the walls.
- **If** narrowing and walls hold and softening doesn't → the geometry is right and the light's spread is not.
- **If** narrowing fails → one shifted intersection is not enough, and the card says why.

**6. If not done.**
Jali, among the most recognisable stonework of the subcontinent, stays a flat cut-out whose light ignores the stone's
depth.

**Limits (known before running):** no source read gives a screen's thickness, so 12 px against 24 px openings is a
guess at proportion. Light is one bounce: no light reflected from walls inside the openings onto the room. The
receiving wall is parallel to the screen (a floor would stretch the pattern). Likeness to a real jali's light is a
later blind pick.

**Result (2026-11-22):** narrowing and the inner walls hold; softening fails as written, by a little, because the
reader cannot see an edge sharper than 1.6 px. **From the image alone at the defaults: the area lit on the wall falls to
0.822 of its area at 0° with the sun at 20°, and to 0.586 at 40° (the thickness predicts 0.818 and 0.580); with no
thickness it stays at 1.004 and 1.008; seen 25° off the normal, each opening shows 5.2 px of its inner wall (median;
5.6 planned), and none with no thickness.** The cast light's edges are 1.64 px wide on a wall 150 px away and 3.23 px on
one 450 px away: 1.97 times, where at least 2 was set; with the sun a point, 1.00. By geometry the sun's penumbra is
0.9 px on the near wall and 2.7 px on the far one, three times; but a perfectly sharp edge, sampled once per pixel and
interpolated, reads 1.5 to 1.6 px with this reader (measured with a point sun, and still 1.5 px with four times the
samples, no sky and no plaster texture), so the near edge reads the reader's floor, not the penumbra. The result is not
changed to meet the bar. The card's second branch ("the light's spread is not right") doesn't describe the failure:
the far edge is about what the geometry gives plus the floor.

All three hold the same way at two and three times the imperfections (softening 1.98 and 2.00).

**Before the run, from looking at the first sheet:** the sunlit patches were clipped to white, which would have cut the
top off every edge; the sun's strength was lowered so they aren't.

**Claim:** a pierced screen's thickness is covered for the sunlight through it and for the eye: the light narrows as
the thickness predicts and the openings show their walls. Its light softens with distance (3.23 px far, against
1.64 near), but this card's measure could not show the near penumbra.

**Changes made:**
- `engine/core/jali.js`; `engine/check/jali.mjs`, `jali-sheet.mjs`; `engine/demo/jali.html`; the engine bundle (all ten
  demo pages' scripts run against it and paint).
- `processes/primitives.md`: `thick-screen`, and the gap list's note brought up to date; `processes/piercing.md`: a
  pointer; `engine/README.md`: one lesson.
- `runs/c028/`; thread T-030.

**Closed:** 2026-11-22

---

## C-027 · Can inlay pieces be cut from banded stone so each piece's bands run along it, and fitted to recesses the motif's own shape, so that both read back?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found inlay covered only by Voronoi regions, a fixed palette and a crackle for seams; no primitive cuts a piece
from a patch of stone chosen and turned for it, or fits pieces along a motif's own outline. Sources on parchin kari
(Wikipedia, "Pietra dura"; India's handicrafts portal on Agra marble inlay; Fodor's on Agra's inlay workshops)
describe Makrana marble carved to make space for the inlay, stones such as lapis lazuli, malachite and carnelian sliced
and cut to shape and fitted so precisely that the joins are practically invisible, and the surface scrubbed, buffed and
polished; floral, geometric and arabesque designs.

**2. What we are doing.**
Write `engine/core/inlay.js`: a marble ground with its own faint veins; stones as banded textures in their own
coordinates; each piece of a design (petals, leaves, a centre) cut from its stone at an offset, turned so the stone's
bands run along the piece's long axis, set into a recess its own shape with a hair-thin seam; the polished surface's
sheen over all of it. Then read the bands' direction and the pieces' edges back from the image.

**3. Why.**
We don't know whether choosing and turning a patch of stone per piece gives bands a reader can see running along each
piece, or whether pieces fitted to the motif's outline can be told, from the image alone, from pieces cut as Voronoi
cells as the existing models do.

**4. What is affected.**
- `engine/core/inlay.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: an `inlay-cut` entry; the process page that covers stone inlay, a pointer.
- The atlas's parchin kari, Mughal and Agra marble inlay, and inlay in wood and bone where it uses the same cutting.

**5. Conclusion.**
At the defaults, on a floral panel, from the image alone (the design's pieces, their outlines and stones are the plan,
which a reader knows):
- bands: in pieces of banded stone, the bands' direction (the structure tensor of brightness inside the piece, away
  from its edge) lies within 15° of the piece's long axis (median over pieces); with each piece turned at random (the
  control), at least 35°;
- fit: along every piece's planned outline, the strongest change in brightness across the outline lies within 1 px of
  it at at least 90 % of points; with the same design cut as Voronoi cells (the control), at at most 50 %.
- **If** both hold → we claim *inlay cut from chosen stone and fitted to the motif is covered*.
- **If** fit holds and bands don't → the pieces fit, but the stone's bands don't read as chosen.
- **If** fit fails → the edges don't follow the motif closely enough to tell from cells, and the card says why.

**6. If not done.**
Parchin kari, the inlay of the Taj Mahal and of Agra's workshops today, stays a Voronoi mosaic in a fixed palette.

**Limits (known before running):** that a cutter turns each piece so the stone's bands run along it is C-018's premise
and is not sourced; sources say only that the joins are almost invisible. Stones are banded textures, not photographs
of stone. The recess and the adhesive are not modelled apart from the seam. Likeness to real inlay is a later blind
pick.

**Result (2026-11-22):** both hold. **On a panel of four flowers, from the image alone at the defaults: in 44 pieces of
banded stone the bands run 3.6° from the piece's long axis (median), against 39.7° with the pieces turned at random;
along the pieces' planned outlines, the strongest change in brightness lies within 1 px of the outline at 92.1 % of
3,044 points, against 30.2 % for the same design cut as Voronoi cells.** Fit is close to its bar. Of the 240 points
missed, 195 lie within 5 px of another piece and 153 are on the stems, which are about 5 px wide and cut from a
strongly banded agate, so a band inside the stem is as strong an edge as its outline. With the imperfections off the
fit is the same (92.1 %); at three times them, the bands read 7.8° and the fit 92.1 %.

**Before the run, from looking at the first sheet:** the marble's veins were a crackle of short wiggles; each stone now
has its own vein scale, and the marble's are broad and sparse. The fitted pieces' edges were first blended in a way that
put the stone's edge most of a pixel inside the outline; they now take marble, seam and stone by coverage, with the
recess on the outline and the piece smaller by the seam. Both before any check ran.

**Claim:** inlay cut from chosen stone and fitted to the motif's outline is covered, measurably apart from Voronoi
cutting and from random turning. That real cutters turn bands along a piece is the model's premise, not a sourced
fact (T-029).

**Changes made:**
- `engine/core/inlay.js`; `engine/check/inlay.mjs`, `inlay-sheet.mjs`; `engine/demo/inlay.html`; the engine bundle.
- `processes/primitives.md`: `inlay-cut`; `processes/mosaic-setting.md`: a pointer.
- `runs/c027/`; thread T-029.

**Closed:** 2026-11-22

---

## C-026 · Can a glaze be given thickness, so that it pools in hollows and thins over ridges, levels the body's fine texture, and blurs the pigment beneath it more where it lies thick?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found glaze in the primitives only as flat layers: `mix-over` for a cobalt wash over glaze, `crackle-network`
for crazing, `tone-bands` for glaze grounds; no primitive gives a glaze a thickness, and Hala and Multani blue pottery's
cobalt under clear glaze is drawn as a flat wash. Sources on Multani kashigari (Ceramic Arts Network, "Blue Kashi
Tiles"; two AIC-IAC documents) describe a red clay body covered with a white engobe (*astar*), the design pounced
through perforated paper, outlined in cobalt and filled with other colours (copper for turquoise), sometimes cut
through the slip as sgraffito, then a transparent glaze sprayed to about 1 mm and fired, either a lead glaze at about
850 °C or a frit of soda, borax and silica up to about 1,020 °C.

**2. What we are doing.**
Write `engine/core/glaze.js`: a body with relief, a slip, underglaze pigment painted on it, and a glaze laid over all of
it whose top surface is the body's relief smoothed (a melted glaze levels itself), so its thickness is that surface less
the body; the glaze tints by its thickness, its surface carries the gloss, and in firing the pigment spreads into it by
an amount that grows with its thickness. Then read the pooling, the levelling and the pigment's spread back from the
image.

**3. Why.**
We don't know whether one smoothed surface over the body is enough to give a glaze the three things a thickness
should: deeper colour where it pools, a smooth gloss over a rough body, and softer painting where it lies thick, each
measurable from the image.

**4. What is affected.**
- `engine/core/glaze.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: a `glaze-layer` entry; `processes/tin-glaze-painting.md` and `slip-painting.md`: pointers.
- The atlas's Multani and Hala blue pottery and kashi tiles, Jaipur blue pottery, and glazed tile work more widely.

**5. Conclusion.**
At the defaults, from the image alone (the body's relief and the painted design are the plan, which a reader knows):
- pooling: under a tinted glaze over white slip, the tint's density (read from the ratio of the channels it absorbs most
  and least, so the lighting cancels) is at least 1.3 times its flat value at the bottom of hollows and at most 0.8 times
  it on the tops of ridges; with the glaze following the body at an even thickness (the control), within 5 % of flat at
  both;
- levelling: on a body with a broad dome and a fine texture, the fine texture's share of the brightness (its standard
  deviation, after removing everything broader than 4 px) is at most half of what the bare body shows, while the dome's
  share is at least 0.7 of it; with the glaze following the body (the control), the fine texture keeps at least 0.8 of
  it;
- spread: cobalt lines under a glaze laid thin on one side and thick on the other have edges at least 1.5 times as wide
  (10-90 %) where the glaze is thick; with no spreading in firing, within 10 %.
- **If** all hold → we claim *a glaze with thickness is covered*: pooling, levelling and the pigment's spread.
- **If** pooling and levelling hold and spread doesn't → the glaze's surface is right and its firing is not.
- **If** pooling fails → one smoothed surface is not enough to give a glaze its thickness, and the card says why.

**6. If not done.**
Blue pottery and glazed tile, among the atlas's best documented crafts in Sindh and Punjab, stay a flat wash with a
crackle on top.

**Limits (known before running):** the glaze's surface is a blur of the body's, not a flow simulation; runs and drips on
upright pieces are only a thickness gradient; the pigment's spread is a blur whose size grows with thickness, not
diffusion in time at a firing temperature; the tint's absorbance is set by eye. Likeness to real kashi is a later blind
pick.

**Result (2026-11-22):** all three hold. **From the image alone at the defaults: under a tinted glaze, the tint is 1.97
times as dense at the bottom of hollows as on the flat and 0.12 times on the tops of ridges, against 0.99 and 1.02 for a
glaze of even thickness; on a body with a broad dome and a fine texture, the fine texture keeps 0.26 of the share of
brightness it has on the bare body, and the dome 1.40, while a glaze that only follows the body keeps 1.05 of the
texture; cobalt lines' edges widen from 1.8 px where the glaze is thinnest to 3.9 px where it is thickest (2.2 times;
1.00 with no spreading).** All three hold with the imperfections off and at two and three times them; the fine
texture's share rises to 0.37 at three times, as the brush's texture grows.

**Run 1, and what changed before run 2.** Run 1 read the glaze of even thickness (the pooling control) as 0.90 in
hollows and 0.93 on ridges, outside the 5 % allowed. The tint was read from the ratio of blue to red so the lighting
would cancel; on slopes facing the lamp the red channel saturated, so it didn't, and half the pixels in each groove
are such slopes. With the spraying even, the median happened to fall on the unsaturated half (1.00); with it uneven,
it didn't. Pixels with a channel at full brightness are now left out. The model was not changed. Run 1's output is
`runs/c026/check-run1.json`. Before the first run, the pinholes were made four times rarer, from looking at the first
sheet; they don't enter any of the measures.

**Claim:** a glaze with thickness is covered: it pools in hollows and thins over ridges, levels the body's fine texture
while keeping its broad form, and spreads the pigment under it more where it lies thick. The three dials that set how
much are set by eye (T-028).

**Changes made:**
- `engine/core/glaze.js`; `engine/check/glaze.mjs`, `glaze-sheet.mjs`; `engine/demo/glaze.html`; the engine bundle.
- `processes/primitives.md`: `glaze-layer`; `processes/tin-glaze-painting.md` and `slip-painting.md`: pointers;
  `engine/README.md`: one lesson.
- `runs/c026/`; thread T-028.

**Closed:** 2026-11-22

---

## C-025 · Can a mirror be held to cloth by a grid of holding threads and a ring of shisha stitch, so that the opening, the ring's stitches, the grid's shape and the glass's reflection all read back?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found the mirror inset in two Lumenary models only (sindhi-mirror-embroidery, sindhi-topi), with the ring of
holding stitches and the glass's shine drawn as a radial gradient in their code, not written as equations. Wikipedia's
shisha page says the mirrors are "attached and surrounded by filling and ladder stitches" in Sindh, that chips of mica
came first, that mirror discs were made from the Mughal period, and that today's are "machine-cut glass ... with a
silvered backing"; it does not say how a mirror is held. Embroidery tutorials (Needle 'n Thread) describe the
traditional shisha stitch as a buttonhole stitch and a chain stitch combined, worked over a square grid of holding
threads laid across the mirror, passing under more of the grid's threads at its corners.

**2. What we are doing.**
Write `engine/core/mirror.js`: each mirror a disc of glass, a square grid of holding threads across it, and a ring of
shisha stitch: a buttonhole loop over the grid at the inner edge, a straight leg out across the glass's rim, and a chain
stitch into the cloth at the outer edge, one of each per stitch; the glass reflecting a room and a light, by its
curvature and its tilt. Then read the opening, the ring's stitches, the grid's shape and the reflection back from the
image.

**3. Why.**
We don't know whether a ring built stitch by stitch over a grid gives an opening and a ring a reader can measure as the
process says they should be (an enclosed opening smaller than the glass, legs that radiate, a count set by the chain's
link, an opening that keeps the grid's square), or whether a curved, tilted glass gives each mirror its own glint.

**4. What is affected.**
- `engine/core/mirror.js`, its check, sheet and demo; the engine bundle; `engine/core/chain.js` gains an exported
  straight-stitch painter (its chain and running stitches must draw exactly as before).
- `processes/primitives.md`: a `mirror-inset` entry; `processes/mirror-embroidery.md`: a pointer.
- The atlas's shisha, Sindhi and Kutch embroidery, Rabari and Banjara work, Baloch dress.

**5. Conclusion.**
At the defaults, on a lattice of mirrors, from the image alone (the mirrors' planned centres and sizes are the design
drawn on the cloth, which a reader knows):
- opening: every mirror's opening is enclosed by thread (100 % of mirrors), and its area is 40 to 85 % of the glass's;
- stitches: in the ring's middle, between its inner and outer edges, thread runs within 15° of radial (median), against
  at least 45° for a ring of chain stitch alone around the same mirrors; the legs counted around that middle are within
  10 % of the stitches planned, in at least 90 % of mirrors;
- grid: of the opening outline's harmonics of order 2 to 12, the strongest is order 4 in at least 80 % of mirrors; with
  no grid (a round opening), order 4's median amplitude is under half of what it is with the grid;
- reflection: in a curved glass, each opening's brightest 2 % is at least 0.25 brighter than its median in at least
  90 % of mirrors, and under 0.1 in a flat, untilted glass; the glints' offsets from their mirrors' centres scatter at
  least 3 times as much with the glasses tilted as with them untilted, and by under 0.05 of a radius untilted.
- **If** all hold → we claim *mirror work is covered*: the inset, its ring, its grid and its glint.
- **If** the opening and the stitches hold and the grid doesn't → the ring is right and the opening's shape is not
  carried by the grid (or the reader can't see it).
- **If** the reflection fails → the glass is a flat patch and the card says what is missing.

**6. If not done.**
Shisha, one of the atlas's widest crafts (Sindh, Balochistan, Kutch, Rajasthan, Afghanistan), stays a gradient-filled
circle in two unshared models.

**Limits (known before running):** the shisha stitch is drawn as its three parts (loop, leg, chain); its knots are not.
That the opening keeps the grid's square is inferred from the tutorials' corners, not from photographs of old work.
Curved glass is assumed for older mirrors (cut from blown glass) and is not sourced; modern machine-cut glass is flat,
which the curvature dial covers. The room the glass reflects is a gradient and a light, not the wearer's surroundings.
Likeness to real mirror work is a later blind pick.

**Result (2026-11-22):** the opening and the grid hold; the stitches and the reflection fail as written, the first
because its control can't be read at this size, the second because it asked every mirror to glint. **On 23 mirrors at
the defaults, from the image alone: every opening is enclosed by thread, at 58 % of its glass's area (0.576 to 0.580);
the ring's thread runs 9.5° from radial (median), and its legs number 48 or 49 against 49 planned, in every mirror;
order 4 is the opening's strongest harmonic in all 23 (0.89 px, against 0.08 px with no grid); curved glass shows a
glint 0.32 above its opening's median brightness (median over mirrors), flat glass 0.01; the glints scatter 0.145 of a
radius with the discs tilted and 0.008 untilted.**

The ring of chain stitch alone, the control for the ring's direction, read 23° from radial where at least 45° was set.
At a 4 px link in a 1.6 px thread it is a solid mesh, 85 % thread in the ring's middle, whose only edges are one-pixel
eyes, so it has no direction to read. Rings of running stitch, added after the run and not counted, read 58°: the
measure does see thread that runs round. Only 17 of 23 mirrors glint by at least 0.25, where 90 % was set; with the
discs untilted, all 23 do. The tilt moves the lamp's reflection, and for some discs it moves it under the ring. The
card asked for two things the same imperfection works against, and the result is not changed to meet it. That the
glass is not a flat patch is plain from the flat control and from the scatter, so the card's third branch ("the glass
is a flat patch") does not describe what failed.

**At more variation** (glass roundness, the opening off centre, the grid's turn, stitch spacing, the legs' lean, tilt,
tarnish): at twice the defaults everything above holds except the glints (16 of 23); at three times the legs number 42
to 48 against 49 (9 of 23 within 10 %), because legs that lean and crowd merge, and 11 of 23 glint.

**Found before the run, by looking at the first sheet:** the glass's normal had the wrong sign, so it was a dish, not a
dome: its top reflected the room below and its glint sat on the wrong side. Fixed before the check first ran.

**Claim:** the mirror inset is covered: an enclosed opening smaller than its glass, a ring whose legs radiate and
number what the chain's link plans, an opening that keeps the grid's square, and curved glass that catches the lamp in
its own place on each disc. Not every disc shows its glint, which is what tilted glass does; how many do on real work is
T-027.

**Changes made:**
- `engine/core/mirror.js`; `engine/core/chain.js` (the thread painter shared, and `straight` exported; the chain and
  kantha checks' outputs are byte-for-byte unchanged); `engine/check/mirror.mjs`, `mirror-sheet.mjs`;
  `engine/demo/mirror.html`; the engine bundle (all seven demo pages' scripts run against it and paint).
- `processes/primitives.md`: `mirror-inset`; `processes/mirror-embroidery.md`: a pointer to it; `engine/README.md`:
  two lessons.
- `runs/c025/`; threads T-026 (the opening's square in real work), T-027 (how many mirrors glint).

**Closed:** 2026-11-22

---

## C-024 · Can a cloth's colours come from dye baths taken in sequence, so that the colours follow the dyes' rules, change when the order changes, and carry the resist's cracks, the blocks' registration and the dye's wicking?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found that Lumenary's ajrak gives each block a finished colour from fixed palettes, with no sequence of baths and
no overdyeing; the resist mask is in two models only. Sources describe ajrak as harda (myrobalan) mordanting, resist
printing, indigo dyeing and then alizarin (madder), which turns crimson where the paste carried alum, with washing
throughout; Bagru's black (syahi) as iron fermented with molasses on harda-treated cloth; and dabu as a mud resist whose
cracks let indigo through as veins, repeated for double and triple dabu with washing after every dyeing.

**2. What we are doing.**
Write `engine/core/dye.js`: a cloth carried through steps in order (harda, block prints of resist, alum or iron
mordant, a crack of the mud resist, an indigo or madder bath, a wash), each print by repeated block impressions that
land a little off and press unevenly, each bath taken up where the resist allows and wicking along the threads; then
read the colours, the cracks, the registration and the wicking back from the image.

**3. Why.**
We don't know whether a sequence of baths, written from the dyes' rules, gives the colours those rules predict on its
own, including when the order changes, or whether the process's marks (veins, offset blocks, wicking) come through
measurably.

**4. What is affected.**
- `engine/core/dye.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: a `dye-baths` entry; the resist-dyeing process page.
- The atlas's ajrak, dabu, Bagru and Sanganer prints, bandhani and leheriya later.

**5. Conclusion.**
The dyes' rules, written in the check independently of the code: madder over iron is black; madder over alum is red
with no indigo before it and violet after it; with no mordant, madder washes out, and the cloth is white, light blue or
blue by the number of indigo baths it took (0, 1, 2 or more). At the defaults, from the image alone:
- colours: in an ajrak-like, a double-dabu and a Bagru-like sequence, each design region's main colour is the one the
  rules predict, in at least 95 % of regions; with the ajrak sequence's indigo moved before its resist, the predictions
  change (red to violet, white to blue) and the image follows them, in at least 95 % of regions;
- cracks: with the mud resist cracking, blue veins cover 2 to 20 % of the resisted areas, at least 5 times their share
  with cracking off;
- registration: a fill block printed a planned 3 px off its outline block reads back as shifted by 3 px (centre to
  centre, within half a pixel), and by under half a pixel when printed true;
- wicking: an edge spreads at least 1.2 times as far along the warp and weft as along the diagonal with wicking on, and
  within 5 % of it with wicking off.
- **If** all hold → we claim *dyeing in baths in sequence is covered*, with its marks.
- **If** the colours hold and the marks don't → the sequence is right and its imperfections aren't modelled well enough
  to read.
- **If** the colours fail → the colour model doesn't follow the dyes' rules, and the card says which.

**6. If not done.**
Ajrak, dabu and Bagru, three of the atlas's best-documented crafts, stay a palette of finished colours with no process
behind them.

**Limits (known before running):** colour is modelled as each dye's absorbance adding up, not as the chemistry of
mordants; the rules are written from the sources read, which differ on step order by workshop; one cloth side only
(ajrak is printed on both). Likeness to real ajrak is a later blind pick.

**Result (2026-11-22):** the colours fail on one rule, and two of the three marks fail as written. **From the image
alone at the defaults, in the ajrak-like, double-dabu and Bagru-like sequences every design region's main colour is the
one the rules predict (108 of 108 regions in each). With the ajrak's two indigo baths moved before its resist, the
predictions change and the image follows them everywhere except where the rules call for violet: madder over alum after
two indigo baths reads dark blue (hue 242, brightness 0.03), so that check matched 67 % of regions.** After one indigo
bath it reads violet (hue 300), and the one-bath swap matches 94 % (not counted; light blue read as blue in 6 regions).
In this model, two baths of indigo absorb more red light than one madder bath absorbs blue. Whether real cloth goes the
same way depends on depths of dye I haven't measured (T-023).

Of the marks: **a fill block printed a planned 3 px off reads back 3.22 px off, and 0.22 px off when printed true.** The
cracks' veins cover 26 % of the resisted area, above the 20 % set (nearly 300 times their share with cracking off, 0.09 %); at
the lowest density they still cover 19 %, so each vein's width, not how many there are, sets the share (T-024).
Wicking reads 0.97 times as wide along the threads as across, against at least 1.2 set, with the control at 0.93
against 1 ± 0.05: both fail. The wicking blurs along the warp and along the weft and averages the two, which spreads
the dye by the same variance in every direction; only its far edge reaches further along the threads, and a 10-90 %
width reads such an edge as slightly narrower there (0.93 in theory; 0.89 measured with the other imperfections off).
The criterion asked a width to see something that lives in the tail (T-025).

**Run 1, and what changed before run 2.** Run 1 read registration as 9.45 px for 3 planned: the fill block sat flush
inside its outline, so a shift laid alum over iron on one side and the outline clipped the fill; the reader measured
the overlap, not the shift. The fill now has 10 px of room on every side. That overlap also showed that madder over
alum and iron together read dark red, where the rules say madder over iron is black; in the model, iron now takes the
dye first, and that overlap reads black in every pixel. Run 1 also read wicking from rays rounded to the pixel grid,
which reads every diagonal edge 1.4 times wider (the control gave 0.73); every pixel now counts at its exact distance.
The colour results are the same in both runs. Run 1's output is `runs/c024/check-run1.json`.

**At more variation** (the block's slip, uneven pressing, the paste's spread and the bath's unevenness all scaled):
at twice the defaults the ajrak keeps 97 % of its regions and the double dabu 81 %, because pressing that uneven lets
indigo through the resist (17 % of a resist turns blue with no cracks at all); registration reads 3.91 and 0.91. At
three times, the ajrak keeps 89 % and the double dabu 57 %. Wicking then reads 1.35 with its control at 1.01, which I
can't explain yet.

**Claim:** dyeing in baths in sequence is covered for its colours where the rules are unambiguous, and the order of the
baths changes the colours as the rules say, except violet under deep indigo. Of its marks, the blocks' registration
reads back; the cracks are too wide; wicking is in the model but this card's measure can't see it.

**Changes made:**
- `engine/core/dye.js`; `engine/check/dye.mjs`, `dye-designs.mjs`, `dye-sheet.mjs`; `engine/demo/dye.html`; the engine
  bundle (all six demo pages' scripts run against it and paint).
- `processes/primitives.md`: `dye-baths`; `processes/resist-dyeing.md`: a pointer to it; `engine/README.md`: three
  lessons (room around the effect, exact distances, widths and tails).
- `runs/c024/` (the check's two runs and the sheet).

**Closed:** 2026-11-22

---

## C-023 · Can running stitch follow a motif's contour in rows, as in kantha, so that the rows' direction, their spacing, the stitch lengths and the quilting's ripple all read back?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found running stitch only along straight lines, seams and edge insets; rows following a curved motif would need
`streamline-trace` and `running-stitch` together, and no treatment combines them. `chain-stitch` (C-022) lays running
stitch along any given path. Sources describe kantha as two to seven layers of old cloth held by running stitch, which
both outlines and fills motifs, with quilting stitches worked closely over the surface that ripple the cloth.

**2. What we are doing.**
Write `engine/core/field.js` (a distance field from a motif's shape, and its level lines traced into paths) and
`engine/core/kantha.js`: rows of running stitch inside each motif along its contour, one row every so many pixels
inward from its edge, rows across the background around the motifs, and the cloth puffed between rows into a ripple
lit from one side; then read the rows' direction, their spacing, the stitch and gap lengths and the ripple back from
the image, against straight rows inside the same motifs as the control.

**3. Why.**
We don't know whether rows drawn from a distance field follow a motif's contour closely enough to read as kantha's
echoing rows, or whether a ripple tied to the rows can be told, by its period, from the texture of the weave beneath.

**4. What is affected.**
- `engine/core/field.js`, `engine/core/kantha.js`, their check, sheet and demo; `engine/core/chain.js` gains a dash
  length for running stitch; the engine bundle.
- `processes/primitives.md`: `contour-rows` and `quilt-ripple` entries; the gap list.
- The atlas's kantha and nakshi kantha, and running-stitch quilting elsewhere (ralli's quilting, Sujni).

**5. Conclusion.**
On three motifs (a circle, a paisley, a lotus of petals) and their background, from the image alone at the defaults:
- direction: inside the motifs, the stitches' median angle to the contour is at most 15°; straight rows inside the same
  motifs (the control) are at least 30° off;
- spacing: at least 80 % of stitches inside the motifs lie on a row (within a quarter of the row gap of one);
- stitch: the most common stitch length is within 20 % of the planned one;
- ripple: across the background rows, the cloth's brightness repeats with a period within 15 % of the row gap and an
  autocorrelation of at least 0.3; with the ripple off, at most 0.1.
- **If** all hold → we claim *kantha's contour-following rows and their ripple are covered*.
- **If** the direction fails → the rows don't follow the contour, and the card says where (on tight curves, at points).
- **If** the ripple doesn't show by its period → it isn't tied to the rows strongly enough to read, or the weave's
  texture masks it.

**6. If not done.**
Kantha, one of the subcontinent's most widely made textiles and a registered geographical indication in Bangladesh as
nakshi kantha, stays without its defining rows and texture.

**Limits (known before running):** the layers are not modelled one by one: the ripple stands for what their quilting
does to the surface. Motifs are given as shapes, as a design drawn on the cloth is. Likeness to a real kantha is a later
blind pick.

**Result (2026-11-22):** three criteria hold; the fourth holds in substance and fails as written, because its control
was badly designed. **On a circle, a paisley and a lotus, from the image alone at the defaults: stitches inside the
motifs sit 5.8° from the contour (median), against 45° for straight rows in the same motifs; 98.8 % of them lie on a
row; the stitch reads 4.5 px against 5 planned; across the background the cloth's brightness repeats with exactly the
row gap (7 px, autocorrelation 0.985).** With the ripple off, the autocorrelation is 0.235, not the 0.1 or less the
card asked for.

**Why the ripple's control fails, recorded in three steps.** (1) First, the weave's own picks (3 px apart) read as a
repeat at 6 px, ripple or not (0.86 with it off): averaging the profile over exactly one pick, which a reader knows from
the cloth's sett, cancels the weave's repeat and its multiples. (2) Next, leaving out the pixel rows under each
stitched row left a gap every 7 px that repeated on its own: the quilting thread is now left out by colour (stitched in
a pale green for the check only), so every pixel row of ground counts. (3) What remained was a near-flat profile whose
residue the autocorrelation, which divides by the profile's own variation, still reads as a repeat. By size the
difference is plain: the repeat's size is 0.062 in brightness with the ripple and 0.006 without it (0.001 with the
imperfections off); at three times the imperfections, 0.065 against 0.014. The criterion should have been the size
against the control (at least 5 times); it is recorded in `engine/README.md` for the cards that follow, and the
result here is not changed to meet it.

**Bugs found on the way, and what was rechecked.** Kantha's row spacing was called `gap`, which the weave reads as the
share of each thread's space left open: it drew no thread. Supplementary weft and darning passed their weave structure
as `ground`, which the weave reads as the colour in its gaps: the colour parser turned it into black, so their gaps were
drawn black in their sheets, demos and checks (first described here as invalid values; they weren't). Every layer now passes the gaps' colour as `groundColour`, and the weave refuses anything but a colour. After
the fix, the checks of C-019 to C-022 were rerun: their results at the defaults are unchanged (darning's bagh still
fails at 18 %); C-020's imperfection sweep is not (see the correction under C-020); their sheets were redrawn. A zero-length path could stop the stitch placement from ending (`holes()` now returns no
holes for a path shorter than a pixel).

**Claim:** kantha's contour-following rows are covered, and the quilting's ripple is tied to the rows and readable by
its period and its size. The card's own control for the ripple was the wrong measure.

**Changes made:**
- `engine/core/field.js`, `engine/core/kantha.js`; `engine/core/chain.js` (a `dash` share for running stitch; no
  holes on a too-short path; the gaps' colour); `weave.js`, `supplementary.js`, `darning.js` (the gaps' colour).
- `engine/check/kantha.mjs`, `kantha-sheet.mjs`; `engine/demo/kantha.html`; the engine bundle (all five demo pages'
  scripts run against it and paint).
- `processes/primitives.md`: `contour-rows` and `quilt-ripple`; `engine/README.md`: what the checks have taught.
- `runs/c023/`; `runs/c020/` and `runs/c021/` sheets redrawn, their checks' results unchanged.

**Closed:** 2026-11-22

---

## C-022 · Can chain stitch be laid along any path, straight or curved, so that each link's eye, the links' spacing and the chain's continuity read back, and the back shows straight stitches?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found no primitive for chain stitch: the path (`streamline-trace`), one loop (`sdf-shape`) and a rounded thread
(`cylinder-shading`) exist separately, but no line of interlocking loops. Sources describe aari as a hook worked from
above a stretched frame with the thread fed from below, each loop pulled up through the one before, and Kashmiri
zalakdozi as chain stitch alone, in concentric rings that fill a shape. Nothing specific was found on Kutch's mochi
work.

**2. What we are doing.**
Write `engine/core/chain.js`: chain stitch along a path, each link a loop from one hole to the next, pinched where the
thread goes into the cloth and rounded at the front where the next link comes up through it, with the eye of each loop
open to the ground, over a `weave-draft` ground; its back as straight stitches end to end; and helpers for paths
(lines, waves, circles, spirals, concentric rings). Then read the eyes, their spacing and the chain's continuity back
from the image, against a running stitch on the same paths as the control.

**3. Why.**
We don't know whether one loop shape, repeated along a path, keeps its eyes and its continuity on tight curves, or
whether the eye alone is enough to tell chain stitch from other line stitches in an image.

**4. What is affected.**
- `engine/core/chain.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: a `chain-stitch` entry; the gap list.
- The atlas's aari, zalakdozi, Kutch and Sindh chain embroidery, and the chain-stitch outlines of many others.

**5. Conclusion.**
On five paths (a straight line, a wave, a circle, a spiral, concentric rings filling an ellipse), from the image alone
at the default imperfections:
- eyes: the number of enclosed eyes on each path within 10 % of the links planned;
- spacing: the eyes' spacing along the path varies by at most 15 % (coefficient of variation);
- continuity: thread present along at least 98 % of each path's length;
- control: a running stitch on the same paths shows at most 5 % as many eyes;
- back: the back shows at most 5 % as many eyes, and is continuous along at least 98 % of each path.
- **If** all hold → we claim *chain stitch is covered*, on straight and curved paths and in concentric fill.
- **If** eyes are lost or merge on the curves → the loop's shape doesn't follow curvature, and the card says where.
- **If** the running stitch also shows eyes → the eye doesn't tell chain stitch apart, and the measure is wrong.

**6. If not done.**
Aari and zalakdozi, and every chain-stitch outline in the atlas's embroideries, stay without a primitive.

**Limits (known before running):** paths are given, as a design drawn on the cloth is; tracing a design from a photo
is a different card. Each link is drawn as a loop over the ground, not as a thread passing through it. Likeness to
real aari or zalakdozi is a later blind pick.

**Result (2026-11-22):** first branch, after a fault in the test set was found and fixed. **On a line, a wave, a
circle, a spiral and concentric rings filling an ellipse, from the image alone at the default variation: eyes within
3 % of the links planned on every path (862 of 869 across the rings), their spacing varying by at most 7 %, the chain
unbroken (1.0); a running stitch on the same paths shows no eyes; the back shows no eyes and is unbroken.** It holds
at two and three times the default hand variation; at four, the wave and the rings lose even spacing.

**The fault, recorded.** The first runs failed on the rings' spacing (25 %). Per ring, the cause was the innermost
rings: the ring helper kept shrinking the ellipse until its tightest curve had a radius of 0.8 pixels, against a link
9 pixels long, which no chain can follow (each link is a chord) and no embroiderer would stitch. `PATHS.rings` now
stops where the tightest curve is tighter than one link. Evening out a closed ring's stitches so the last one closes it
(as an embroiderer does) was tried first, on the guess that the short closing link was the cause; it wasn't, and it is
kept because it is how a ring is closed. Before the fix, the 'off' run also failed on the rings, for the same reason.

**The limit, measured.** Every ring, kept or not, measured on its own: the eyes' spacing holds (variation about 5 %)
on curves whose tightest radius is down to a third of the link length, and breaks only at a tenth (25 %). The helper's
stopping point, one link, leaves a margin.

**Claim:** chain stitch is covered, on straight and curved paths and in concentric fill; the eye tells it from a
running stitch, and its back reads as straight stitches.

**Changes made:**
- `engine/core/chain.js` (`chained`, `stitch`, `holes`, `PATHS`); the engine bundle rebuilt with it.
- `engine/check/chain.mjs` (with the per-ring limit), `chain-sheet.mjs`; `engine/demo/chain.html` (its script runs
  against the bundle and paints).
- `processes/primitives.md`: the `chain-stitch` entry, with its limit.
- `runs/c022/check.json`, `runs/c022/chain-sheet.png`.

**Closed:** 2026-11-22

---

## C-021 · Can darning stitches be laid on the ground cloth's own threads, so that their counts, their alignment to the threads and their direction all read back?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
Lumenary's phulkari model darns on a grid of picture cells, not on the threads of a cloth, because nothing wove the
cloth (C-018). `weave-draft` now does (C-019). Sources describe phulkari as darning in untwisted floss silk (pat) on
hand-woven cotton (khaddar), worked from the back so the long floats show on the face, in horizontal, vertical and
diagonal darning that forms geometric patterns, and bagh as covering the whole ground; none of those read describes
counting the ground's threads, though darning follows them by its nature.

**2. What we are doing.**
Write `engine/core/darning.js`: floss stitches laid along the ground's own picks (horizontal) or ends (vertical),
each float over a set number of ground threads and each pick-up under a set number, staggered row to row, in blocks
with their own direction, with untwisted floss's spread and its sheen, which depends on the stitch's direction
against the light; then read the counts, the alignment, the direction and the coverage back from the image.

**3. Why.**
We don't know whether stitches tied to the cloth's threads can be told, from the image alone, from stitches laid on a
grid that ignores them (as Lumenary's are), or whether the direction-dependent sheen that phulkari is known for comes
through as a measurable difference between blocks.

**4. What is affected.**
- `engine/core/darning.js`, its check, sheet and demo; the engine bundle.
- `processes/primitives.md`: a `counted-darning` entry; the darning-stitch processes' pages.
- The atlas's phulkari and bagh, and darned embroideries elsewhere.

**5. Conclusion.**
Read from images only, at the default imperfections:
- counts: the most common float and pick-up, in ground threads, equal the plan, for horizontal and vertical blocks;
- alignment: the median distance from a stitch's end to the nearest ground-thread boundary (threads counted in the
  image) is at most 0.15 of a thread, and a control with stitches on a free grid, as Lumenary's are, is above 0.2;
- direction: at least 95 % of blocks read back with their planned direction;
- sheen: under side light, horizontal blocks are at least 15 % brighter than vertical ones, and within 5 % with the
  sheen off;
- coverage: in a bagh the ground shows through at most 5 % of the covered area.
- **If** all hold → we claim *darning on the cloth's own threads is covered*.
- **If** everything but alignment holds → the stitches don't follow the threads closely enough to tell from a free
  grid, and the card says by how much.
- **If** the sheen difference doesn't show → the floss's sheen is modelled without its dependence on direction.

**6. If not done.**
Phulkari and bagh, the atlas's most named embroidery after chikankari, stay stitched on picture cells, and the
direction-dependent light their makers worked for stays unmeasured.

**Limits (known before running):** the floss is a layer over the ground, as in C-020; the back (short pick-ups) is
drawn for completeness, not measured; "15 % brighter" is a property of the model's light, not a measurement of real
pat silk; likeness to a real phulkari is a later blind pick.

**Result (2026-11-22):** none of the three branches as written: four of the five criteria hold and the fifth, which
no branch anticipated, fails. **At the default imperfections, from the image alone: floats and pick-ups read back as
planned (5 and 1); stitch ends sit on the ground's threads (median 0.0 of a thread, against 0.25 for the free-grid
control); all 8 blocks read back with their direction; under side light horizontal blocks are 21 % brighter than
vertical ones, and 1 % with the sheen off. But a bagh leaves 18 % of its ground bare, against the 5 % allowed.**

**Why the bagh fails.** With a float of 5 and a pick-up of 1, a sixth of every row is pick-up, where the ground shows:
the 18 % follows from the counts. Sources describe bagh as covering the ground entirely. Two explanations, untested:
bagh's floats are much longer than its pick-ups, on finer khaddar; or the floss spreads over the pick-ups. The defaults
were not changed to pass; T-022 is the measurement against real bagh.

**Checks on the checks.** The alignment control only differs from aligned stitches when the threads are uneven: with
the imperfections off both read 0.0, as they should. Two bugs in the check were found and fixed before these numbers:
blocks had no stable identity (fixed in `blocks()`, which now returns the same object for the same block), and the
pick-up count was limited to gaps between two whole stitches clear of a block's edges, which a 6-thread repeat in a
12-thread block rarely allows. Sweep: counts, direction and sheen hold at three times the default imperfections;
alignment holds at twice (aligned 0.111 against 0.286) and fails at three times, where the control falls to 0.2.

**Claim:** darning on the cloth's own threads is covered: its counts, its alignment to the threads, its direction and
its direction-dependent sheen all read back, and it can be told from stitches laid on a grid. A bagh's full coverage
is not covered yet.

**Changes made:**
- `engine/core/darning.js` (`darned`, `blocks`, `PLANS`); the engine bundle rebuilt with it.
- `engine/check/darning.mjs`, `darning-sheet.mjs`; `engine/demo/darning.html` (checked by running its script against
  the bundle: it paints).
- `processes/primitives.md`: the `counted-darning` entry, with what it doesn't cover.
- `threads.md`: T-022, the bagh's coverage.
- `runs/c021/check.json`, `runs/c021/darning-sheet.png`.

**Closed:** 2026-11-22

---

## C-020 · Can a supplementary weft lie over the woven ground so that motif, binding and ground all read back, and the back tells continuous from discontinuous?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
`weave-draft` (C-019) weaves a ground from a draft and reads back through its imperfections. Supplementary weft,
the extra non-structural weft that makes the figure in jamdani and Banarasi brocade, isn't covered by any primitive
(C-018). Sources describe two kinds: discontinuous, where the extra weft is laid only inside each motif (jamdani, put
in by hand with small spools; Banarasi kadhua, with no floats on the back between figures), and continuous, running
selvedge to selvedge with floats on the back, which in Banarasi cutwork are clipped afterwards.

**2. What we are doing.**
Write `engine/core/supplementary.js`: a thicker extra weft laid over a `weave-draft` ground along pattern lines, on
the face where a motif bitmap says, tied down by a binding warp end every so many ends, in three kinds (discontinuous,
continuous, cutwork), seen from the face or the back; then read the motif, the binding, the ground and the kind back
from the rendered cloth alone.

**3. Why.**
We don't know whether laying an extra weft over the ground keeps the ground's structure readable around the motifs,
or whether one primitive can carry both kinds in a way that only the back tells apart, as it does on the loom.

**4. What is affected.**
- `engine/core/supplementary.js`, its check, sheet and demo; `engine/core/weave.js` returns its thread geometry so
  the extra weft lies on the same threads.
- `processes/primitives.md`: a `supplementary-weft` entry; the gap list.
- The atlas elements it serves: jamdani, Banarasi brocade and the named handloom saris with woven figures.

**5. Conclusion.**
Read back from images only, at the default imperfections, over three motifs:
- face: the motif recovered with IoU of at least 0.9 once binding points are closed; no float on the face longer than
  the binding allows;
- ground: outside the motifs, the ground's structure reads back as in C-019;
- back: each of the three kinds is told apart by how much extra weft shows outside the motifs (9 cases).
- **If** all hold → we claim *supplementary weft is covered*, in both kinds.
- **If** the face and ground hold but the back can't tell the kinds apart → the kinds are drawn alike, and the card
  says what the back is missing.
- **If** the ground stops reading back around the motifs → laying the extra weft disturbs the ground, and the card
  says how.

**6. If not done.**
Jamdani and brocade, two of the atlas's most named weaves, stay out of reach, and so do most of the woven saris among
its geographical indications.

**Limits (known before running):** the extra weft is drawn as a layer over the ground along pattern lines, not as
picks inserted into the ground's sequence; how a jamdani weaver forms the shed for each motif pick wasn't found in the
sources read. The read-back assigns pixels to cells by nominal thread spacing. Likeness to real jamdani or brocade is a
later blind pick.

**Result (2026-11-22):** first branch, after a fault in the read-back was found and fixed. **Over three figures (a
stepped buti, a kalka, a vine border with buti) and three kinds, read from the image alone at the default
imperfections: the figure is recovered exactly (IoU 1.0), no face float is longer than the binding allows (5 ends at
most with a binding end every 6), the ground reads back as plain weave around the figures, and the back tells all
nine cases apart** (outside the figures: continuous 1.0 covered; cutwork 0.58-0.69 beside the figure and 0 beyond it;
discontinuous 0).

**The fault, recorded.** The first run assigned pixels to cells by the nominal thread spacing, as the card's limits
said it would. With the imperfections off everything passed; at the defaults the figure read back at IoU 0.49-0.70
while the ground and the back still passed. Uneven yarn and beat add up across the cloth until the real threads sit up
to half a thread from where a ruler puts them. The read-back now counts threads in the image (`trackBoundaries` in
`engine/check/readback.mjs`): each next boundary is the lowest point of the warp or weft colour's profile within 0.6
to 1.45 thread-spacings of the last. It still uses no knowledge of the figure; it uses the weaving plan a reader would
know (ground picks per pattern line, the binding interval), which is how "once binding points are closed" in the
conclusion was applied: the figure is compared with itself less its binding points.

**Can it fail?** Each figure's face read against the other figures scores IoU 0.11-0.16 (0 of 6 pass). The kinds are
three-way: all nine read correctly. Imperfections: all nine pass at 1.5 and twice the defaults, none at three times.

**Claim:** supplementary weft is covered, in both kinds and cutwork. The face is the same for all three, as on the
loom; the back tells them apart.

**Changes made:**
- `engine/core/supplementary.js` (`figured`, `bitmap`, `layout`, `band`, `MOTIFS`); `engine/core/weave.js` returns its
  thread geometry (checked byte for byte: its images are unchanged).
- `engine/check/readback.mjs`, shared by both checks (the weave check gives the same results on it);
  `engine/check/supplementary.mjs`, `supplementary-sheet.mjs`; `engine/demo/supplementary.html`.
- `processes/primitives.md`: the `supplementary-weft` entry.
- `runs/c020/check.json`, `runs/c020/supplementary-sheet.png`.

**Closed:** 2026-11-22

**Correction (2026-11-22, found during C-023):** "all nine pass at 1.5 and twice the defaults" was measured with the
cloth's gaps drawn black by a bug: `figured` passed its weave structure as `ground`, which the weave reads as the gaps'
colour, and the colour parser turned it into black (0, 0, 0), which the read-back counts as dark warp. With the gaps in
their intended mid-grey (`groundColour`), all nine still pass at 1.5 times the defaults, but at twice only six do: the
vine-and-buti figure fails in all three kinds. Forcing the black gaps back reproduces nine of nine, so the colour is the
whole cause. The results at the defaults, and the confusion test, are unchanged. `runs/c020/check.json` now holds the
corrected sweep.

---

## C-019 · Can one primitive weave plain, twill, basket and satin from a draft, and keep the structure readable through the cloth's imperfections?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-018 found no primitive for weave structure: Lumenary's three weaving models (tapestry, Navajo, kente) shade rounded
threads and repeat cells, but nothing takes a draft (which warp end is up at each crossing). Supplementary weft
(jamdani, brocade) and darning on the cloth's own threads (phulkari) can't be built until one does.

**2. What we are doing.**
Write `engine/core/weave.js`: a drawdown from a weaving draft (threading, tie-up, treadling) or a named structure,
and cloth rendered from it with seeded imperfections (yarn thickness, uneven beating, wavy threads, gaps between
threads), then check the structure by reading it back from the rendered image alone.

**3. Why.**
We don't know whether one draft-driven primitive can carry the four basic structures, or whether its imperfections,
which are what keep it from reading as a filter (C-012, C-013), would blur the structure a weaver would recognise.

**4. What is affected.**
- `engine/core/weave.js`, `engine/check/weave.mjs`, `engine/demo/weave.html`, new; the first code in `engine/`.
- `processes/primitives.md`: a `weave-draft` entry; the weaving processes' pages.
- Cards for supplementary weft and darning, which build on it.

**5. Conclusion.**
The read-back uses only the image and the nominal thread spacing a weaver would know (ends and picks per unit): float
lengths along warp and weft, and how the pattern repeats along the two diagonals.
- **If** all four structures read back correctly with the imperfections at their defaults → we claim *weave structure
  is covered*: the primitive is the base for supplementary weft and darning.
- **If** they read back only with the imperfections off → we claim *the imperfections, as modelled, destroy the
  structure*: the defaults are cut until they don't, and the card records where that line is.
- **If** a structure doesn't read back even with the imperfections off → the drawdown or the read-back is wrong for
  it, and the card says which.

**6. If not done.**
Every woven element in the atlas (about 80 named handloom weaves, khes, sussi, mashru, dhurries) stays a picture
filter with stripes, and jamdani and phulkari have nothing to sit on.

**Limits (known before running):** the read-back checks structure, not likeness: whether the cloth looks like a real
mashru or khes is a later blind pick against photographs. The draft notation is the standard four-part one; double
cloth and other multi-layer weaves are out of scope.

**Result (2026-11-22):** first branch. **All seven structures (plain; twill 2/2, 3/1 and 1/3; basket 2/2; five-end
satin and sateen) read back correctly from the rendered cloth alone, with the imperfections off and at their
defaults: float lengths exact, and 100 % agreement on how the pattern repeats along the diagonals.** A four-part draft
(straight draw on four shafts, 2/2 twill tie-up, treadles in order) gives the same drawdown as the named 2/2 twill.

**Can the check fail?** Read against every other structure's expectations, 0 of 42 wrong pairs pass. The first
version let twill 2/2 pass as basket 2/2, because it only checked the offsets strong in the *expected* structure, and
basket's are a subset of twill's; the check now also requires that offsets strong in the image are predicted. The
fault was in the read-back, not the weave.

**Where the imperfections start to hide the structure:** all seven read back at 1.5 times the default slub, beat,
wobble and fibre; at twice, plain weave fails (6 of 7); at three times, 2 of 7; at four, none. The defaults have about
half again of headroom.

**Claim:** weave structure is covered. `weave-draft` is the base for supplementary weft and for darning on the cloth's
own threads. What the check doesn't show is likeness: whether a satin with striped warp looks like a real mashru, or a
coarse plain weave like khaddar, is for a blind pick against photographs once the atlas has samples of them.

**Changes made:**
- `engine/core/weave.js`, `engine/core/random.js`: the first code in patternbook's engine.
- `engine/check/weave.mjs` (the read-back, the confusion test, the sweep), `weave-sheet.mjs` and `png.mjs` (a PNG
  writer with no dependencies); `engine/demo/weave.html`, a page with the structure's drawdown and every dial.
- `processes/primitives.md`: the `weave-draft` entry, and a note under the gaps that warp and weft is now covered.
- `tools/process_models.mjs`: the generated line for a primitive no Lumenary model applies now says so plainly.
- `runs/c019/check.json`, `runs/c019/weave-sheet.png`.

**Closed:** 2026-11-22

---

## C-018 · How much of Lumenary's maths is shared operations, and how much is written once per treatment?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
The 214 models (C-017) carry 610 equations with notes; Lumenary's six foundation pages cover the tools every treatment
shares. In the code, the engine exports 82 helper functions and 57 of them are imported by three or more treatments,
nearly all low-level (pixel access, seeded randomness, smoothing, blurs, noise, edges, colour conversion, palette
matching, clustering); only a few are craft-level (cloth fill, carved stone, wood fill, star polygons).
`processes/primitives.md` doesn't exist.

**2. What we are doing.**
Tag each of the 610 equations with the primitives it applies, from a vocabulary built first from the foundation pages,
the shared code and a sample of the equations and then frozen, marking the equations that apply no shared operation
as written for one treatment; then write `processes/primitives.md` from the tags.

**3. Why.**
We don't know whether the treatments are mostly composed from shared operations or mostly bespoke maths. The answer
says whether the atlas's new treatments can be written by composing primitives (and so whether primitives become the
engine's core), and which operations the subcontinent's processes need that no treatment has yet.

**4. What is affected.**
- `processes/primitives.md`, new; the `primitives` fields of the 214 models and of the 82 process pages.
- Whether `engine/core/` (`docs/architecture.md` section 7) is built around primitives.
- METHOD 2c step 4, which would then write an element's maths by composing them.

**5. Conclusion.**
A primitive counts as shared when three or more models apply it.
- **If** at least 70 % of the 610 equations apply a shared primitive, and 40 or fewer shared primitives cover them →
  we claim *Lumenary's maths is compositional*: primitives become the engine's core, and new treatments are written
  mainly by composing them.
- **If** under 50 % → we claim *it is mostly bespoke*: `primitives.md` records the shared parts, and new treatments are
  written per process, with no core library yet.
- **Between 50 and 70 %** → mixed: record which families compose and which don't, and build the core only for the
  families that compose.
- Recorded either way: the operations the subcontinent's processes need that no primitive covers yet.

**6. If not done.**
Each new treatment re-derives operations already written dozens of times over, and METHOD 2c step 4 has nothing to
compose from.

**Limits (known before running):** the vocabulary is one classifier's; where one primitive ends and the next begins is
a judgment, so the count of primitives matters less than the share of equations covered; an equation can apply
several primitives; his equations describe his code, which may simplify the physics.

**Result (2026-11-22):** first branch on the headline; the middle band once foundation-level operations are set aside.
**489 of the 610 equations (80 %) apply a shared primitive, and 31 shared primitives are enough to reach 70 % of all
equations** (the best 10 reach 46 %, the best 20 reach 60 %, the best 40 reach 75 %). 68 primitives were applied, 58 of
them shared. The other 116 equations are bespoke: 85 written for one treatment (41 of them geometric constructions:
Penrose tilings, L-systems, reaction-diffusion), 25 layout, 6 constants.

**The card's wording, recorded.** "40 or fewer shared primitives cover them" can be read as the number needed to reach
the 70 % (31: met) or as the number of shared primitives in all (58: not met). The card's limits, written before the
run, said the count matters less than the share covered, so the first reading is taken; both are stated here.

**How much it depends on judgment.** Without the 18 primitives added after the freeze: 69.2 %, just under the line.
Without foundation-level operations that carry no craft (seeded random numbers, smoothstep, tone curves, blur, simple
blends): 65.9 %, the middle band. By class, the making classes compose most: drawing 92 %, printing 91 %, photographic
91 %, stitch 88 %, carving and glaze 94 % (fewer equations); geometric constructions least (59 %), then styles (63 %)
and digital effects (74 %). Without the foundation-level operations the making classes still hold up (stitch 84 %,
carving 88 %, glaze 81 %, drawing 78 %, printing 71 %), while photographic drops to 52 % and cutting to 43 %.

**Claim:** Lumenary's maths is compositional at the level of image operations, and its craft classes compose at the
level of craft operations too. Either reading points the same way: build `engine/core/` around the primitives the
making families use (tone-modulated line and dot screens, lattice repeats, relief shading and tone-to-height,
misregistration, crackle networks, stitch grids, resist masks), and write geometric constructions per treatment.

**The equations undercount the code.** Shared helpers are imported far more widely than their operations are written
down: blur by 89 treatments against 17 models' equations, saturation changes 59 against 10, palette snapping 26
against 10, brightness from RGB 19 against none.

**What the subcontinent's crafts need that no primitive covers yet:** supplementary weft (jamdani, brocade) and chain
stitch (aari, tambour, Kutch and Sindh chain work), not at all; weave structure from a draft, darning on the cloth's
own threads, glaze with thickness (pooling, breaking, slip trailing), several dye baths in sequence (ajrak's resist,
mordant and overdyeing), cutting inlay from veined stone, the mirror inset with its ring of holding stitches, and light
through a thick pierced screen, only in part. Multi-block registration is covered by composing misregistration,
lattice repeat and multiply blend; low relief and pierced screens are covered.

**Changes made:**
- `processes/primitives.md`, new: the 71 entries with their maths, the helpers that implement them, a generated
  "Applied by" line each, and the gaps above.
- `processes/models/lumenary-equation-tags.tsv`: the 610 tags. The 214 model files gain `primitives` and per-equation
  tags; the 82 process pages gain their `primitives` line.
- `tools/process_models.mjs`: reads the tags; refreshes the "Applied by" lines (a second run changes nothing).
- `runs/c018/`: the summary with its hard calls, the vocabulary as frozen before tagging and as final, the code-import
  counts.
- `docs/architecture.md` section 7b: the result, and which primitives `engine/core/` starts from.

**Closed:** 2026-11-22

---

## C-017 · How many physical processes lie behind Lumenary's 214 treatments?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
Lumenary's data (`vendor/lumenary/src/data`) holds 214 entries in 14 sections with 610 equations; patternbook's process
library (`processes/`) has a template and no pages. By section, 113 entries sit where physical making is the subject
(light and glass, physical feel, print and craft, painterly, photographic, world, Sindhi, South Asian and Islamic) and
101 where it isn't (design movements, digital, typographic, geometric and generative, motion, subject-aware).

**2. What we are doing.**
Convert all 214 entries into patternbook's model format: one machine-readable model per entry (its steps, equations,
dials, facts, history and credit), each filed under the physical process it models or marked as not a physical
process (a style, a machine's effect, a geometric construction), with a process page at "listed" for every process
found. The vendored data is read, never changed.

**3. Why.**
We don't know how many distinct processes the 214 looks come down to, how many models each process gets, or how much
of Lumenary is about making at all. The answer decides whether the process library can be seeded from Lumenary or
has to be written mainly from other sources.

**4. What is affected.**
- `processes/`: the models, the process pages it creates, `index.md`.
- `processes/primitives.md`, seeded from the shared operations the models use.
- T-019 (giving each atlas element its process) builds on the processes this card finds.

**5. Conclusion.**
- **If** at least half the entries model a physical process and those entries fall into at most a third as many
  processes (three or more models per process on average) → we claim *the process is the right unit and Lumenary is a
  strong seed*: process pages start from his models.
- **If** fewer than half model a physical process, or the processes are nearly as many as the entries → we claim
  *Lumenary is mostly a catalogue of looks*: its entries are kept as models of looks, and process pages are written
  mainly from other sources.
- Recorded either way: models per process, and the processes no subcontinent element in the atlas seems to use.

**6. If not done.**
The process library stays an empty template, and Lumenary stays 214 filters arranged by its own sections.

**Limits (known before running):** "physical process" against "style" is a judgment for some entries (a risograph is
a process, Bauhaus is a style, a glitch is a machine's fault); the rule is written down and applied the same way to
all 214. His "how" steps describe what his code does, which can differ from the physical process it imitates. One
classifier.

**Result (2026-11-22):** neither branch as written; the second in substance. **115 of the 214 entries (54 %) imitate
a physical process, and they fall into 82 processes: 1.4 models per process, with 59 processes holding a single
model.** The first branch needed three or more per process and fails on that alone. The second needed fewer than half
to be physical, or processes nearly as many as the entries; 82 against 115 is closer to that than to a third.

| | entries |
|---|---|
| imitate a physical process | 88 |
| a style, genre or tradition that rests on one process it also imitates | 27 |
| imitate none: geometric constructions 40, digital effects 22, styles 20, motion 15, subject-aware 2 | 99 |

Processes with the most models: halftone screening, relief carving and tin-glaze painting (four each); intaglio
engraving, screen printing, paper cutting, pen and ink (three each). By family: printing 20 models, painting 14, optical
devices 13, drawing 12, stitch 11, photographic 11, carving, cutting and glaze 5 each, the rest fewer.

**Claim:** Lumenary is broad rather than deep in processes. Just over half of it imitates physical making, spread
across 82 processes, most of them once. So a process page can start from his model for its maths and dials, but the
rest of it (the process itself, its constraints, its imperfections, its variants across traditions) has to be written
mainly from other sources. His entries stay as credited models either way.

**Checks on the result:** five design movements were filed as styles resting on a print process (Art Deco and
Victorian on engraving, retro and pop art on screen printing, Swiss design on halftone), against the brief, which named
Art Deco as a style; flipping them leaves 110 physical (51 %), still 82 processes, 1.3 per process. The finding doesn't
move.

**A fault in the brief, recorded:** it named Hala blue pottery as a variant of tin-glaze painting, and the classifier
followed it. That ware is usually described as painted on a white slip under an alkaline glaze. The tin-glaze page
carries the note. **A gap in the card:** its two branches left the middle open (between one-third and "nearly as
many"), and the result landed there. Not done here: the processes no atlas element uses (needs T-019) and
`primitives.md`.

**Changes made:**
- `processes/models/lumenary/`: 214 model files, each crediting Lumenary and his commit; `processes/models/lumenary-map.tsv`: the classification.
- `processes/`: 82 process pages at "listed", each holding its models; `index.md`.
- `tools/process_models.mjs`: the converter. It reads `vendor/lumenary/` and never writes to it, and regenerates only
  the block between a page's markers.
- `runs/c017/classification-summary.md`: the classifier's rule, counts and hard calls.

**Closed:** 2026-11-22

---

## C-016 · Is the atlas's lean toward India Wikipedia's, or the subject's? (Pakistan's textiles and dress)

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
C-015 found 227 elements in Textiles and dress from English Wikipedia alone: 73 of them attested for Pakistan, 92
attested for India and no other country.

**2. What we are doing.**
Re-enumerate Pakistan's textiles and dress from sources other than English Wikipedia (Pakistan's geographical-indication
register, Lok Virsa, UNESCO's intangible-heritage lists, public-domain colonial surveys such as the *Journal of Indian
Art and Industry* and the provincial monographs and district gazetteers, *Colours of the Indus* as a study-only source,
and the Urdu, Sindhi, Punjabi (Shahmukhi) and Pashto Wikipedias), each element with a source, and compare with C-015's
73. Pashto is added to the list because Khyber Pakhtunkhwa's dress would otherwise have no source in its own language.

Alongside it, not as part of the measure: every source on the list of other sources (registers, monument lists,
UNESCO, craft institutions, books, regional Wikipedias, ArchNet, Wiki Loves Monuments, open museum collections, old
photograph archives) is checked for what it covers, how it can be reached and what may be reused, and recorded in
`references/sources.md`.

**3. Why.**
We don't know whether English Wikipedia undercounts Pakistan, or whether the subcontinent's textiles really lean
toward India in what is named and documented. The answer decides whether each country needs its own sources before
its permutation passes.

**4. What is affected.**
- T-016's answer, and the atlas's source plan per country.
- `atlas/textiles-and-dress.md`: elements and Pakistani attestations the new sources add, each with its source.
- `atlas/coverage.md`'s country counts.
- `references/sources.md`, new: where the atlas looks, and what each source allows.

**5. Conclusion.**
Counted as Pakistan's textile elements after the pass: C-015's 73, plus elements new to the atlas, plus atlas elements
newly attested for Pakistan.
- **If** that rises by at least 50 % (37 or more) → we claim *English Wikipedia is the bottleneck for Pakistan*, and
  every country gets its own source list before its permutation passes.
- **If** it rises by less than 20 % (under 15) → we claim *English Wikipedia was a fair first net for Pakistan's
  textiles*; the lean is mostly the subject's, or shared by every source we can reach.
- **Between** → English Wikipedia undercounts, not decisively; own sources for the thinnest countries and domains
  only.
- Recorded either way: how many of C-015's 73 the new sources confirm.

**6. If not done.**
The atlas treats one encyclopedia's skew as the shape of the subcontinent, and every sample inherits it.

**Limits (known before running):** one country, one domain; the sources differ in kind (a register lists products, a
survey lists crafts by district, an encyclopedia lists what volunteers wrote); Urdu, Sindhi, Punjabi and Pashto pages
are read through machine reading; whether a name is a new element or another name for one already listed is a
judgment, recorded each time.

**Result (2026-11-22):** first branch on the card's own measure. **Sources other than English Wikipedia add 45
textile and dress elements for Pakistan to C-015's 73 (+62 %): 38 new to the atlas, 7 already in it but not attested
for Pakistan.** Four of the 45 (jablo, polko, kanjri, paro) rest only on Sindhi Wikipedia, which may draw on English
Wikipedia; without them the rise is 41 (+56 %), still past the threshold. 51 of the 73 were confirmed; the other 22 were
not found in what was read, which is not the same as absent. 10 more names may be other names for listed elements
(`atlas/judgment-calls.md`).

Where the 45 came from (a row counts once for each source it cites): Pakistan's list of notified geographical
indications (30 October 2024) 45, Sindhi Wikipedia 23, the Peshawar district gazetteer (1897-98) 21, Baden-Powell's
hand-book of Punjab manufactures (1872) 20, the Sind gazetteer (1907) 18, Urdu Wikipedia 16, the Hazara gazetteer
(1907) 12, the V&A's collection 9, the Baluchistan gazetteer (1908) 8, the Chitral report (1928) 7, and a few others.
UNESCO's lists have no textile or dress element for Pakistan. Among the additions: hand block printing in Sindh
(attested by the 1907 gazetteer at Tatta, Karachi and Hyderabad; C-015 had it for India only), the chogha and shoqa
coats, pattu woollens of Chitral and Gilgit-Baltistan, the Kalasha dress and its shushut headdress, and the Kashmir
shawl, pashmina and sozni, which Azad Kashmir has notified.

**What the card did not answer, and why (design fault).** Its title asks whether the atlas's lean toward India is
Wikipedia's or the subject's. Its measure answers a narrower question: does English Wikipedia undercount Pakistan?
Yes, by at least 56 %. The same sweep would add Indian elements too (India's GI register lists 822, against the part
English Wikipedia shows; Indian-language Wikipedias; India's gazetteers), and no Indian arm was run, so the
India-to-Pakistan ratio after both sweeps is unknown. The card needed a control arm and didn't have one; the
reviewing agent named it. T-020 is that arm.

**The source register.** 41 sources checked (23 listed and 4 found along the way, some split into several rows):
14 usable now, 12 usable with effort, 9 study-only, 6 not reachable. The most useful for the thin countries: Sri
Lanka's Department of Archaeology map service (2,842 sites with Sinhala, Tamil and English names, period, district and
coordinates, through a public ArcGIS service that needs no key); Pakistan's notified GI list (194 entries, 108 of
them crafts and textiles, by province; only 17 GIs are registered, 5 of them crafts); Bangladesh's GI register (67
registered, about 16 crafts or textiles, in Bengali). Nothing found serves the Maldives; Nepal and Bhutan stay thin.
Along the way: the Met's search API was retired on 1 October 2026 and its replacement is paginated; UNESCO's World
Heritage data forbids scraping and modification (study-only); the Archaeological Survey of India refused automated
access (its lists came from archived copies); Wikimedia Commons timed out for the whole pass; Lok Virsa's national
inventory of intangible heritage (52 entries) is marked "All Rights Reserved". ArchNet's, the British Museum's and the
V&A's licence terms came from search-result quotes and are unconfirmed.

**Changes made:**
- `atlas/textiles-and-dress.md`: 38 elements added in a section of their own, not yet placed in families; 7 rows gain
  Pakistan with their sources; 51 rows gain their confirming sources. The atlas has 793 elements.
- `atlas/judgment-calls.md`: the 10 possible other names.
- `references/sources.md`, new: the register, and the keys the new rows cite.
- `tools/atlas_coverage.py`, new: coverage regenerated from the domain files (Pakistan 165 → 210 elements; India
  alone 334 → 329).
- `runs/c016/`: both passes' full output and request logs.
- T-016 partly answered. T-020 opened: the Indian arm. T-021 opened: the same craft notified on both sides of a
  border.

**Closed:** 2026-11-22

---

## C-015 · How much of the subcontinent's made world does a memory sketch miss?

**Status:** closed
**Opened:** 2026-11-22

**1. Where we are.**
`docs/atlas.md` has a first pass written from memory: architecture in 8 families and about 77 named elements, nine
other domains at family level only (about 46 named groups), and no element attested by any source.

**2. What we are doing.**
Enumerate every domain down to element level from sources (Wikipedia's category trees and list pages through its
API, Wikidata, and the geographical-indication registers of India, Pakistan and Bangladesh as listed on Wikipedia),
each element with at least one source URL, its regions (historical and modern country) and any named regional
varieties as candidate branches; then compare the result with the memory pass. Queries and fetches are saved in
`runs/c015/`.

**3. Why.**
We don't know how wide the subject is in countable terms, where memory was thin, or how unevenly the sources cover
the subcontinent's countries. The permutation passes (one element at a time, with samples) need a list that came
from sources, or they inherit memory's gaps.

**4. What is affected.**
- `docs/atlas.md`'s first pass, replaced by per-domain lists in `atlas/`.
- The order of the permutation passes (thin domains and regions early).
- The coverage baseline every later pass is measured against.

**5. Conclusion.**
- **If** elements found only by the sources make up at least 25 % of the final list → we claim *a memory sketch is
  not a fit basis for the atlas*, and every later pass starts from sources.
- **If** under 25 % → we claim *the memory sketch was a fair skeleton*, and sources mainly add attestations and
  branches.
- Either way: memory items no source attests are kept out of the atlas (listed separately, not deleted), and the
  share of elements attested only for India, against those attested for Pakistan, Bangladesh, Sri Lanka, Nepal,
  Bhutan or the Maldives, is recorded as the sources' bias to correct in sampling.

**6. If not done.**
Every permutation pass starts from a list one person remembered, and the atlas's gaps become invisible.

**Limits (known before running):** Wikipedia's categories are uneven and partly English-language framing; a Wikipedia
article attests that an element is named and documented, not what it looks like (that is the samples' job); "element"
against "branch" is a judgment call, recorded where it was hard.

**Result (2026-11-22):** first branch. **Of 755 elements found, 533 (71 %) came only from the sources.** A memory
sketch is not a fit basis for the atlas; every later pass starts from sources.

Three passes ran in parallel (architecture and gardens; textiles, jewellery and body; painting, crafts, script,
street and ritual), about 230 requests to English Wikipedia's API between them. Merged, with 14 elements found twice
filed once and four homonyms qualified:

| Domain | Elements | Candidate branches | In the first pass |
|---|---|---|---|
| Architecture | 184 | 60 | 75 |
| Gardens and water | 16 | 14 | 7 |
| Textiles and dress | 227 | 356 | 41 |
| Jewellery and adornment | 45 | 80 | 15 |
| Body and floor | 18 | 16 | 8 |
| Painting and depiction | 48 | 80 | 24 |
| Objects and crafts | 117 | 165 | 24 |
| Script and lettering | 63 | 8 | 15 |
| Street, transport and signs | 17 | 14 | 9 |
| Ritual and festival objects | 20 | 3 | 4 |
| **Total** | **755** (94 families) | **796** | **222** |

**What memory missed most:** Sri Lanka, Nepal, Bhutan and north-east India almost entirely (moonstones and guard
stones, dhunge dhara water spouts, Bhutan's thirteen arts, the Mizo puan and the mekhela sador); the parts of a temple;
Bengal's chala and ratna roofs; rest houses as a building type; the sari's named drapes (about 20) and about 80 named
handloom weaves; appliqué and metal-thread work; puppets and masks; about 40 scripts; archaeological wares.
About 40 first-pass items found no source (`atlas/unattested.md`).

**The sources' bias, recorded:** elements attested for India 504, Pakistan 165, Sri Lanka 69, Bangladesh 65, Nepal 53,
Bhutan 31, Maldives 9; 95 name no country; 334 (44 %) are attested for India alone.

**Limits that matter:** English Wikipedia only; India's geographical-indication table shows only part of the 822 it
claims, Pakistan has no list there and Bangladesh's is incomplete; about 50 rows rest on a navigation box or category
membership; some regions were inferred, not read (flagged in `atlas/judgment-calls.md`); rate limiting left some
first-pass items unqueried (unconfirmed, not disproved). All in `atlas/README.md`.

**Changes made:**
- `atlas/`: ten domain files, `coverage.md`, `unattested.md`, `boundary.md`, `judgment-calls.md`, `README.md`.
- `runs/c015/`: the three passes' full output, their request logs, `merge_atlas.py`, `stats.json`, and the memory
  sketch the card checked.
- `docs/atlas.md`: the memory sketch replaced by the enumeration's summary; the order of work now puts correcting
  the sources' bias before the first samples.
- T-016 opened: the sources' bias. T-017 opened: first-pass items never queried.

**Closed:** 2026-11-22

---

## C-014 · Does giving an agent the Lumenary engine move its pages off the AI look?

**Status:** closed
**Opened:** 2026-11-16

**1. Where we are.**
In C-005, unguided agents put a bakery, a wildlife-photography portfolio and a lentil-soup
recipe page on the same cream / terracotta / pill-badge base; the Lumenary engine (214
treatments) now runs in our tooling and hasn't been given to an agent.

**2. What we are doing.**
Give three fresh agents the C-005 briefs for the bakery, the photographer and the recipe,
word for word, adding only: make the page's pictures with the Lumenary engine
(`runs/c014/lumenary-for-agents.md` and `treatments/lumenary/CATALOG.md`). No style file, no
problem entry. Then blind-pick each new page against its C-005 counterpart.

Measures, per pair:
- **(a)** which looks less AI-made; **(b)** which site would I rather spend time on.
- C-005 default checklist (0–5) on the new pages, by eye for false hits.
- Which treatments each agent chose, and how many pictures it made.

**3. Why.**
We don't know whether better *pictures* alone change how a whole page reads. C-010's judge
named one picture tell ("polygon-ish") and four page tells; if the engine only fixes the
pictures, the pages may still read as AI-made.

**4. What is affected.**
- Whether the README tells agents to use the engine by default for imagery.
- The two-layer claim: if engine pages win, the top layer can move a page by itself; if they
  lose or tie, the bottom layer (guides) matters more, as C-010 suggested.

**5. Conclusion.**
- **If** the engine pages win (a) in at least 2 of 3 pairs → we claim *treated imagery alone
  moves pages off the AI look*, and the README points agents at the engine for pictures.
- **If** they win (a) in at most 1 → we claim *the engine improves pictures but not the page's
  reading*; the next card pairs the engine with a style file.
- (b) and the checklist score are recorded either way; a high checklist score on a winning
  page would mean the palette default survived while the pictures changed.

**6. If not done.**
We'd have an integrated engine and no evidence it helps an agent's page, which was the reason
to integrate it.

**Limits (known before running):** one run per brief; the C-005 pages were made two weeks
earlier, in a different session, by the same agent setup; the engine pages load one 631 KB
script and render pictures as they load; judge as before.

**Result (2026-11-16):** second branch on (a). **The engine pages won "less AI-made" in 1 of 3
pairs, and "rather spend time on" in 3 of 3.**

| Brief | (a) less AI-made | (b) rather spend time on | Pictures | Treatments the agent chose | Agent time |
|---|---|---|---|---|---|
| Bakery | **engine** | **engine** | 6 | risograph, screen-print, rubber-stamp | ~18 min |
| Wildlife photographer | tie ("I love both!") | **engine** | 12 | film-grain, cyanotype | ~34 min |
| Lentil soup recipe | C-005 (unguided) | **engine** | 3 | screen-print | ~16 min |

Saif, on the photographer pair: "I love both! I think these are basic examples to show the possible
power of the engine, but we can explore more usages and see what people would like."

**The page base didn't move.** All three engine pages are still on the agent's house style:
- cream backgrounds `#f4ecdc`, `#f1ede4`, `#f3eee1` (trait 1, 3/3) and warm near-black text (trait 2, 3/3)
- small uppercase labels (trait 4, 3/3) and serif type throughout (Iowan Old Style)
- one warm accent, now red rather than terracotta (`#b2372a`, `#c8381c`, `#a3160f`, hue 2–11°, just
  outside trait 3's 15–45°)
- no pill chips (trait 5, 0/3)

So, by eye, about 3 of 5 traits, with the accent shifted redder.

**Choice was narrow.** Out of 214 treatments, the three agents used 5, four of them from print and
craft or photographic sections (risograph, screen-print, cyanotype, film-grain, plus rubber-stamp).

**Claim:** for these briefs, giving an agent the engine made pages Saif would rather spend time on
every time, but it didn't consistently make them read as less AI-made (1 win, 1 loss, 1 tie). The
pictures changed and the page around them stayed on the default, which fits C-010: four of the
five tells the judge named are about the page, not the pictures.

**Limits that matter:** the judge can tell which page used the engine from its pictures, so these
pairs weren't blind in practice; one run per brief; the C-005 pages came from an earlier session.

**Changes made:**
- README: the engine is listed for imagery, with this result: it makes pages more appealing, and
  doesn't by itself remove the AI look.
- `tools/blind.sh` now rewrites relative asset paths in the blind copies (C-014's engine pages load
  the engine by a relative path, which broke inside `blind/`).
- T-014 opened: engine plus a style file. T-015 opened: other judges.

**Closed:** 2026-11-16

---

## C-013 · Does Lumenary's risograph ink model read as less "filtered" than our press?

**Status:** closed
**Opened:** 2026-11-16
**From:** T-013

**1. Where we are.**
In C-012 our `press` treatment made C-011's drawings read as printed and the page as less
AI-made, but Saif said the treated drawings looked filtered.

**2. What we are doing.**
Make a copy of `runs/c011/arm-b.html` with its 10 drawn elements printed by `riso` (our colour
separation plus Lumenary's risograph ink model and constants, default dials, same two inks
`#1a1a1a` / `#3f6e96`), and blind-pick it against C-012's `press`-treated page. Only the
printing model differs.

Measures:
- **(a)** which page looks less AI-made; **(b)** on which are the drawings more convincingly
  printed or hand-made; **(c)** which page's drawings look more filtered (or neither / both).

**3. Why.**
We don't know whether "filtered" came from *our* choice of imperfections (wobbling edges, ink
spread, dot-screened tints) or would come from any procedural print model. Lumenary's model
keeps edges where they are and uses only grain, uneven density and misregistration.

**4. What is affected.**
- Which print model the PS style file names as its candidate (`press`, `riso`, or neither).
- T-013: whether "filtered" is about the kind of imperfection, or about procedural imperfection itself.

**5. Conclusion.**
- **If** `riso` wins (c), with Saif calling the press page the more filtered one or neither
  filtered → we claim *the edge-distorting imperfections caused the filtered look*; `riso`
  replaces `press` as the PS style's candidate.
- **If** both still read as filtered, or `press` is less filtered → we claim *switching to
  Lumenary's ink model didn't fix it*; the next test is one of T-013's other candidates
  (uneven strength, treating text too, plain drawings).
- (a) and (b) are recorded either way.

**6. If not done.**
The PS style keeps a candidate treatment that the judge called filtered, and we don't learn
whether a second, independently built model avoids it.

**Limits (known before running):** n = 1; Saif has seen C-012's press page, so it may be
recognised; the two pages differ in more than one imperfection (no wobble or spread in `riso`;
grain instead of dot screen; ink density under 100%), so a result can't say *which* of those
mattered; `riso`'s light tints print sparser than their nominal coverage.

**Result (2026-11-16):** second branch. **`press` was the less filtered of the two; (a) and (b)
were ties.**

| | (a) less AI-made | (b) drawings convincingly printed | Looks more filtered |
|---|---|---|---|
| `riso` (`arm-b.html`, page 1) | tie | tie | **yes** |
| `press`, C-012 dials (`arm-a.html`, page 2) | tie | tie | no |

Saif: "Both are really good! One has darker lines, one has lighter lines." On (b): "Both are good!"
(The first blind pair opened only page 1 in Saif's browser; `tools/blind.sh` now opens the pages
one at a time and prints both links. The judgement above was made with both pages open.)

**What changed between them** (by construction, not tested separately): `riso` keeps edges where
they are, has no ink spread, lays tints as random grain instead of a dot screen, and never prints
ink fully solid (lines at about 80–95% black). That last one is the "lighter lines" Saif noticed.
Which of these made `riso` read as more filtered isn't known.

**Claim:** for this page, Lumenary's risograph ink model read as *more* filtered than our press,
while looking as good on the other two questions. So C-012's "filtered" wasn't caused only by
press's edge wobble and ink spread: a model without those still read as an effect, more so.

Read together with C-012, "filtered" is relative. The press page was the filtered one next to the
untreated page, and the less filtered one next to `riso`.

**Changes made:**
- `press` stays the PS style's candidate treatment (still not adopted: C-012's filtered finding stands).
- `riso` kept as a treatment, with this result in `treatments/theory/riso.md`.
- T-013 stays open, with a new candidate: solid ink. Lines printed below full density may read as
  processing (Saif's "lighter lines").

**Closed:** 2026-11-16

---

## C-012 · Does a press treatment on the drawings remove the "polygon-ish" tell?

**Status:** closed
**Opened:** 2026-11-16
**From:** T-012

**1. Where we are.**
C-011's PS-style page won both blind questions, but its drawings are crisp vector SVG, the kind
C-010's judge called "polygon-ish, no streaks, no flares"; the new `treatments/press` treatment
(two-colour letterpress: ink spread, edge wobble, misregistration, screened tints, grain) hasn't
been tested.

**2. What we are doing.**
Make a copy of `runs/c011/arm-b.html` whose 10 drawn elements (the title lettering and 9 drawings) are run through
`Treatments.treatAll('svg[role=img]', { treatment: 'press' })` with the page's own two inks
(`#1a1a1a`, `#3f6e96`), and blind-pick it against the untreated original. Nothing else differs.

Measures:
- **Blind pick:** (a) which page looks less AI-made; (b) on which page do the drawings look
  printed or hand-made rather than computer-drawn.
- **One more question:** does either page's drawings look "filtered", like an effect laid on top?
- Treatment time on load.

**3. Why.**
We don't know whether the top layer can fix the one C-010 tell that the guides can't, or
whether a procedural imitation of printing just reads as a new kind of filter.

**4. What is affected.**
- Whether `treatments/` becomes a tested part of the library, and whether the PS style file
  names `press` as its treatment.
- METHOD.md's two-layer claim (that the drawing tell belongs to a separate layer).
- T-012's answer.

**5. Conclusion.**
- **If** the treated page wins (a) and (b), and Saif doesn't call it filtered → we claim *a
  treatment derived from the printing process removes the drawing tell on top of a page the
  guides already got right*. The PS style file names `press`.
- **If** it wins (b) but Saif calls it filtered → we claim *it reads as printed, but as an
  effect*; tune the dials down and retest before adopting.
- **If** it loses (a) or (b) → we claim *this treatment didn't help*; the drawing tell needs
  something other than print imperfections (better drawing, not better printing).

**6. If not done.**
The top layer stays an idea, and the PS winner keeps its polygon-ish drawings.

**Limits (known before running):** n = 1; Saif has seen the untreated page in C-011, so it may
be recognised; the treatment was written by me, so I chose its strength (dials used: wobble 0.45, spread
0.35, grain 0.25, starve 0.2, others default; set gentler than the defaults after a look, before
the pick); same judge who named the tell. Seen before the pick: the smallest lettering inside
drawings ("30 SECONDS") thickens with the ink spread and gets harder to read.

**Result (2026-11-16):** second branch. **The treated page won both looks questions, and
Saif called its drawings filtered.**

| | (a) less AI-made | (b) drawings look printed / hand-made | Looks filtered? |
|---|---|---|---|
| Press-treated (`arm-b.html`, page 2) | **won** | **won** | **yes** |
| Untreated C-011 winner (`arm-a.html`, page 1) | lost | lost | no |

Treatment cost on load: about 100 ms for 10 elements in headless Chromium.

So the top layer did what the guides couldn't: on this page, it moved the drawings away from
"computer-drawn" and the whole page with them. But it's visible *as* a treatment. The judge can
see that an effect was applied, which is the risk METHOD.md's two-layer note named (the same
filter everywhere becomes its own look).

**Candidate reasons it reads as filtered** (from looking at the pages; not tested):
1. **Everything got the same treatment, equally.** A real press run is uneven across a sheet;
   here every drawing has the same wobble, grain and speckle density.
2. **The drawings were already "hand-drawn" vectors.** C-011's agent drew wobbly, hatched SVG,
   and printing it adds a second layer of fake imperfection on top of the first.
3. **The small lettering inside drawings thickened**, which looks like processing more than
   like ink.
4. **The text around the drawings is untreated.** On a real printed page the body type would
   carry the same ink spread, so treated drawings beside crisp text stand out.

**Claim:** for this page, a press treatment derived from the printing process made the
drawings and the page read as less AI-made, but as treated. It isn't adopted into the PS style
file yet; per the card, tune it and retest first.

**Changes made:**
- PS style file: `press` named as a *candidate* treatment with the C-012 result, not as adopted.
- `treatments/README.md`: the C-012 result.
- T-012 answered (partly); T-013 opened: what stops it reading as filtered.

**Closed:** 2026-11-16

---

## C-011 · Does a "human touch" style from PS Magazine fix what the judge called cold and empty?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-010

**1. Where we are.**
In C-010 the judge called the C-008 line-art page (our only style win) "cold… very unhuman"
with an "almost non existent" header, and named enthusiastic copy and "polygon-ish" drawings
as AI tells on others.

**2. What we are doing.**
Give two fresh agents the C-007/C-008 router-troubleshooting brief, one with the line-art style
(`technical-line-art-monochrome.md`, including its C-010 note) and one with the new
`hand-inked-two-colour-field-magazine.md` (from PS Magazine 1953 and 1961), then blind-pick.
The comparison arm is the best style we have, not the default, so the bar is higher than in C-008.

Measures:
- **Blind pick:** (a) which looks less AI-made; (b) which would I rather have open when my
  internet is down.
- **Judge's tells** (METHOD.md, from C-010): Saif writes one line per page on what gives it
  away, and I count how many of the five C-010 tells each page gets.
- Words, time, size; style adherence by eye.

**3. Why.**
We don't know whether the things the judge said were missing (marks and texture in drawings,
a real header, a plain voice, density) can be supplied by a written style, or whether "human
touch" is something an agent can't produce from instructions.

**4. What is affected.**
- Whether the hand-inked style joins the library as a tested style.
- The judge's checklist: confirmed as something a style can act on, or not.
- T-010's answer.

**5. Conclusion.**
- **If** the PS-style page wins (a) and gets fewer judge's tells than the line-art page →
  we claim *a written style can supply some of the human touch the judge found missing*.
- **If** it wins (a) but the judge still names tells like "polygon-ish" or "uncanny voice" →
  we claim *it moved the needle but agents can't yet carry the hand-made qualities*;
  record which tells survived.
- **If** it loses (a) → we claim *this style didn't help*, and say whether the drawing,
  the voice or the layout is the likely reason, from the judge's notes.

**6. If not done.**
The library's style axis stays at "less AI-made than the default", with no attempt at what
the judge actually asked for.

**Limits (known before running):** n = 1 per arm; same judge, who wrote the tells this style
targets (risk of rewarding the style for matching the judge's words); agents can't really
hand-ink; PS's voice was written for 1950s soldiers.

**Result (2026-10-31):** first branch on the picks. **The PS-style page won both questions**
against the line-art style, our previous best.

| | (a) less AI-made | (b) use while internet is down | Words | Time | Size |
|---|---|---|---|---|---|
| PS Magazine style (`arm-b.html`, page 1) | **won** | **won** | 1,450 | ~4 min | 52 KB |
| Line-art style (`arm-a.html`, page 2) | lost | lost | 730 | ~4 min | 28 KB |

Saif on (b): "Page 1! But it is bit harder to navigate the technical details, unlike page 2."

The PS page did what the file asked: white page, `#1A1A1A` ink, one spot blue `#3F6E96` (46
uses, plus its tint `#C9D6E2`), a Century Schoolbook body serif, 5 SVG hatch patterns, and 4
roughening filters (`feTurbulence`/`feDisplacementMap`) so lines aren't perfect. It's about twice
as dense in words as the line-art page, which is the density the file asked for.

**Not collected:** Saif's per-page tells. The session ended here, so the card's second
measure ("fewer judge's tells") is unanswered, and so is whether any of the five C-010 tells
survived.

**Claim:** for this brief, a style file written to supply what the judge said was missing
(marked, textured drawing; a real header; a plain voice; density) produced a page the judge
found less AI-made *and* preferred to use, against the best previous style. The cost Saif
named is navigation: technical details were harder to find than on the cleaner page.

**Limits that matter:** n = 1; the judge wrote the tells the style was built against; tells
weren't collected; 2× the words, so density and style aren't separated.

**Changes made:**
- Hand-inked style: `tested_in: [C-011]`, `best_example`, a note on the navigation cost.
- T-010 partly answered; T-011 opened (keep the human touch, fix navigation).

**Closed:** 2026-10-31

---

## C-010 · What does the human judge actually see as AI-made?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-009

**1. Where we are.**
The C-005 palette checklist failed to predict Saif's "AI-made" judgement twice (C-007, C-009):
pages scoring 0/5 were still called AI-made.

**2. What we are doing.**
Saif writes, for each of six judged pages shown shuffled as A–F (`runs/c010/sheet.html`;
mapping in `runs/c010/order.txt`, not shown), the specific elements that read as AI-made.
I then sort every named element into "already on the C-005 checklist" or "not on it".

The six: both arms of C-007, C-008 and C-009 (router ×4, CLI docs ×2), including the one
page Saif judged *less* AI-made (C-008 line-art).

**3. Why.**
We don't know what the judge is reacting to. Every "less AI-made" result in this project
rests on that judgement, and the only automated measure we have doesn't track it.

**4. What is affected.**
- METHOD.md's default checklist: kept, extended, or replaced by one drawn from the judge's words.
- Candidate reasons in C-009 (typographic style reads as AI; broken margin; familiar docs layout).
- What the next art-style file must avoid.

**5. Conclusion.**
- **If** at least half the elements Saif names are not on the C-005 checklist → we claim *the
  palette checklist measures the wrong thing*, and build a new checklist from Saif's words
  (elements named on ≥2 pages).
- **If** most named elements are already on it → we claim *the checklist names the right
  things but misses how they combine*, and keep it with a note.
- Either way: if the C-008 line-art page gets the fewest named elements, that's consistent
  with its blind win; if it doesn't, the C-008 win needs re-examining.

**6. If not done.**
Every "less AI-made" claim keeps resting on a measure we can't explain, and new styles get
written to avoid tells nobody has named.

**Limits (known before running):** one judge, who has already seen these pages and knows some
results; written answers, so things that are hard to name may be missed; I do the sorting.

**Result (2026-10-31):** first branch, and the side check went against C-008.

Saif's notes, matched to pages after answering (`runs/c010/order.txt`):

| | Page | Saif's words |
|---|---|---|
| A | C-008 IKEA line-art style (won C-008) | "the wide margins are so… neat and clean, it has an unremarkable cold finish that makes it very unhuman, the top part is always so empty and fragile, and little, the header section is almost non existent, and goes right off into the part assuming you know what you are looking for" |
| B | C-008 unguided | "The language is very… enthusiastic, very unnatural and uncanny like" |
| C | C-007 unguided (won "would use") | "Visuals are very polygon-ish, no streaks, no flares, none of that human-touch" |
| D | C-009 NASA style | "Empty spaces" |
| E | C-009 unguided | "Very standard — fitting perhaps, as a very technical page" |
| F | C-007 troubleshooting entry | "Too much text!" |

**Elements named, sorted:**

| Element | Pages | On the C-005 checklist? |
|---|---|---|
| Too-clean, empty white space; cold, sterile finish | A, D | no |
| Missing or weak header; no orientation before the content | A | no |
| Enthusiastic, uncanny copy voice | B | no |
| Perfect, geometric vector drawings with no texture or marks | C | no |
| Too much text | F | no |
| Generic, standard layout (but "fitting") | E | partly: that's what the checklist's five traits add up to |

**Not one element Saif named is a palette trait.** Cream, terracotta, pills and eyebrows (the
whole C-005 checklist) weren't mentioned on any page. So the checklist was measuring
something real (the agent's default) but not what this judge reads as AI-made.

**The element named twice is emptiness, and it was named on both human-style pages** (A IKEA
line art, D NASA typographic). Both style files carried over print's generous white space.
On screen, Saif reads that as cold and unhuman.

**Side check: the C-008 line-art page got the *most* criticism (3 elements), not the fewest.**
That doesn't contradict its blind win, which was relative ("less AI-made than the other
page"), and the other page's uncanny copy may have decided it. But it means C-008 showed
*less AI-made than the default*, not *reads as human*. The README and art-style file
overstated it.

**Claim:** for this judge, a page reads as AI-made through emptiness and sterility, copy voice,
perfect vector drawing, and too much text, not through palette. The two human-sourced styles
so far fixed the palette and brought emptiness with them.

**Changes made:**
- METHOD.md: a second checklist, **the judge's checklist**, from Saif's words; the palette
  checklist is kept but relabelled as "the agent's default", not "AI-looking".
- README and the line-art style file: C-008 restated as relative ("less AI-made than the
  default"), with C-010's criticism attached.
- Both style files: a note that print's white space read as cold and empty on screen.
- T-010 opened: what does "human touch" look like on a web page? (Saif's words: streaks,
  flares, a real header, a voice that isn't enthusiastic.)

**Closed:** 2026-10-31

---

## C-009 · Does a second, unrelated human art style also move a page off the AI look?

**Status:** closed
**Opened:** 2026-10-31

**1. Where we are.**
C-008's art style (IKEA line art) won both blind questions on its own, but it was taken from an
entry that had already won twice, so we have one style and it was picked for success.

**2. What we are doing.**
Write an art-style file from the NASA Graphics Standards Manual (NHB 1430.2, January 1976,
public domain), then give two fresh agents C-005's CLI-docs brief, one with that style file
and one with no guidance, and blind-pick the two pages.

The CLI-docs brief is chosen because its unguided page in C-005 was the clearest case of the
default overriding the subject (cream `#f6f3ec` + orange `#c2410c` for a command-line tool).

Measures:
- **Blind pick:** (a) which looks less AI-made [primary]; (b) which would I rather use to
  learn and look up this tool.
- **Default checklist (0–5)**, by eye for false hits.
- **Style adherence (0–6)**, fixed before the run from `swiss-grid-helvetica-red.md`:
  (1) white page; (2) only black, one red near `#CC273D`, warm grey, with no pastels;
  (3) Helvetica, headings Medium/Bold, upper and lower case, no all-caps labels;
  (4) flush left, nothing centred; (5) a visible column grid with thin rules and a white
  top band; (6) square corners, no shadows, gradients or pills.
- Words, time, size.

**3. Why.**
We don't know whether "a human-sourced art style moves the page off the default" holds in
general, or only for IKEA's line art, which happens to come with drawing devices that also
pulled in structure (C-008).

**4. What is affected.**
- C-008's claim: widened to human-sourced styles in general, or kept to that one style.
- `library/art-styles/` gets a second entry, or a note that only one has been shown to work.
- The README's claim about the art-style axis.

**5. Conclusion.**
- **If** the NASA-style page wins (a) → we claim *two unrelated human design systems each
  moved a page off the AI look on a subject they weren't made for*; the style axis is worth
  growing.
- **If** it ties or loses (a) → we claim *C-008's result may be specific to the IKEA style*,
  and the next card has to work out what that style has that this one doesn't.
- (b) is recorded either way. A win on (a) with a loss on (b) means the style hurt
  usability for docs.

**6. If not done.**
The style axis rests on one style that was chosen because it had already won.

**Limits (known before running):** n = 1 per arm; same judge; NASA's manual is about
identity (logo, stationery, vehicles, signage), not web pages, so the style file is my
translation. Its logo and "worm" logotype must not appear, and the page must not imitate NASA.

**Result (2026-10-31):** second branch. **(a) a tie: "Both look AI-made". (b) the unguided
page won.**

| | (a) less AI-made | (b) learn and look up | Style adherence | Default checklist | Words | Time | Size |
|---|---|---|---|---|---|---|---|
| NASA-derived style (`arm-b.html`, page 2) | tie | lost | ~5.5/6 | 0/5 | 627 | ~1.5 min | 24 KB |
| No guidance (`arm-a.html`, page 1) | tie | **won** | — | 5/5 | 650 | ~1.5 min | 25 KB |

Same length, same time, same size, so effort isn't the explanation.

**The styled page followed the file closely.** It had a white page, black ink, red `#CC273D` only
on the download panel and code highlights, Helvetica Light/Bold in upper and lower case, flush
left, a black navigation bar with numbered sections, a box diagram in an outline, thin rules,
and square corners throughout. It lost half a point because its code blocks used a lighter
pink `#FF6B7D` for red on black. It also had a **layout flaw the style file didn't cause**:
`body { margin: 0 }` with no side gutter, so the giant "Sift" heading and the body text run
right up against the left edge of the window.

**The unguided page was the full default again:** cream `#f7f5f0`, warm near-black text,
terracotta `#b4521f`, a monospace orange eyebrow, pills, rounded cards, and its font stack
names Inter.

So the checklist scored the two pages 0/5 and 5/5, and Saif called both AI-made and preferred
the default one to use. **The palette checklist doesn't predict Saif's judgement** (also seen in
C-007).

**Claim:** for this brief, a second human-sourced style (NASA's 1976 typographic system) didn't
move the page off the AI look, unlike IKEA's line-art style in C-008. So C-008 doesn't
generalise to "any human style" yet.

**Candidate reasons, none tested:**
1. IKEA's style is **drawing-led**, so the page's main content became custom illustration. NASA's
   is **typographic**, and big Helvetica with black bars and a red block is itself a look agents
   produce when asked to be "bold" or "Swiss". It may read as a known AI alternative rather than
   as human work.
2. The missing side margin made the styled page look broken, which might read as "generated".
3. For (b), the unguided page had docs conventions Saif may simply be used to (search box, top
   nav, rounded quickstart steps). That's familiarity, not style.

The next card has to ask Saif *what* reads as AI-made on each page, rather than guessing.

**Changes made:**
- `swiss-grid-helvetica-red.md` is kept, with `tested_in: [C-009]` and a note that it lost.
- README: the art-style claim narrowed to "one of two styles has worked".
- T-009 opened: ask Saif to point at what reads as AI-made.

**Closed:** 2026-10-31

---

## C-008 · Does a human-sourced art style, given alone, stop a page looking AI-made?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-003

**1. Where we are.**
In C-007 the unguided router page already had the right troubleshooting structure, and Saif
still called both pages AI-looking; IKEA's entry, whose rules are largely visual, won both
of its blind tests.

**2. What we are doing.**
Give two fresh agents the C-007 router-troubleshooting brief: one with no guidance, one with
only `library/art-styles/technical-line-art-monochrome.md` (IKEA's visual system, no
structural rules). Then put the two pages in a blind pick.

Both pages are new; Saif has seen C-007's.

Measures:
- **Blind pick:** (a) which looks less AI-made [primary]; (b) which would I rather have open
  when my internet is down.
- **Default checklist (0–5)** and `css-profile.py` on both.
- **Style adherence (0–6)** on the styled page: white page; ink + ≤2 greys only (status-light
  colour allowed per the file's exception); one sans family, two weights; line art with two
  weights; circular callout with leader; square corners / no pills or shadows.
- Words, time, size.

**3. Why.**
We don't know whether art style is a separate axis that can be moved from one problem to
another. If it is, the library should hold art styles as their own entries, apart from the
problem entries (T-003). If it isn't, IKEA's wins came from its style and structure together.

**4. What is affected.**
- Whether `library/art-styles/` stays as a separate axis, and the entry template's
  `art_style` field.
- T-008: whether the troubleshooting entry should borrow a visual style rather than more structure.
- The README's account of what makes a page look AI-made.

**5. Conclusion.**
- **If** the styled page wins (a) → we claim *a human-sourced art style moves a page off the
  AI look on its own, on a problem it wasn't drawn from*; art styles become their own axis.
- **If** it ties or loses (a) → we claim *the visual system alone doesn't remove the AI look*;
  what reads as AI-made lies elsewhere (layout patterns, copy, interaction), and the next card
  asks Saif to point at it.
- **If** it wins (a) but loses (b) → record that the style cost usability on this content
  (likely candidate: colour-coded status lights).

**6. If not done.**
We'd keep guessing whether "looks AI-made" is about visuals or structure, and T-008 would be
rewritten blind.

**Limits (known before running):** n = 1 per arm; same judge, who knows the hypothesis; the
art-style file's colour exception (for status lights) is mine, not from IKEA; the style file
was derived from an entry that already won, so it isn't a random style.

**Result (2026-10-31):** first branch. **The art-style page won both questions.**

| | (a) less AI-made | (b) use while internet is down | Style adherence | Default checklist | Words | Time | Size |
|---|---|---|---|---|---|---|---|
| Art style only (`arm-b.html`, page 1) | **won** | **won** | 6/6 | 2/5\* | 591 | ~3.5 min | 31 KB |
| No guidance (`arm-a.html`, page 2) | lost | lost | — | 5/5 | 609 | ~2.5 min | 34 KB |

\* Both of the styled page's checklist hits are false positives. Its ink `#231F20` falls inside
the "warm near-black" range because that range overlaps IKEA's ink, and its amber is the
status-light colour the style file allows. Its real default score is 0/5.

The two pages are nearly the same length (591 vs 609 words) and took similar time, so this
result isn't about how much content or effort went in, unlike C-001.

What the styled page did:
- White page, `#231F20` ink, Helvetica in two weights. Colour (green `#2E9E4F`, amber
  `#E59A0B`) appears **only on the drawn status-light dots**, which is the file's exception
  as written.
- Isometric line drawing of the router with a circular magnified callout joined by a leader
  line; numbered picture panels for each fix; square frames (4px radius), no pills, no shadows,
  no uppercase labels.
- It also organised the page as "1 Find the four lights → 2 Match the pattern → go to
  letter A/B/C/U", and each letter is a run of numbered picture panels. **The style file has
  no structural rules**, so this came from the agent combining the drawing devices with the
  task. Style and structure aren't fully separable: a visual system that's built around
  numbered drawings pulls the page toward step-by-step panels.

The unguided page again hit the full default: cream `#f4f1ea`, warm near-black text,
uppercase "TROUBLESHOOTING" eyebrow, pill chips, rounded shadowed cards.

**Claim:** for this brief, a visual system taken from a human source, with no structural
guidance, moved the page off the AI look and made it the one Saif would use. Read with C-007,
where the same problem with good *structure* still looked AI-made, the AI look here sat in
the visual language, not the organisation.

**What this doesn't show:** the style was taken from an entry that had already won, so a
random human style might do less; n = 1; the colour exception was mine and it was needed
(the page uses it); the styled agent couldn't screenshot its own work, and the unguided one's
ability to wasn't checked.

**Changes made:**
- `library/art-styles/` is kept as its own axis: `tested_in: [C-008]`, best example recorded.
- README: an agent picks a **problem entry and an art-style file**, separately.
- Template: `art_style` now points to a file in `library/art-styles/` when one exists.
- T-003 answered; T-008 updated (a troubleshooting page should pair structure with a style).

**Closed:** 2026-10-31

---

## C-007 · Does the troubleshooting entry beat the default on a router troubleshooting page?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-007

**1. Where we are.**
Entry #2 (troubleshooting by symptom) found 6 devices constant across four makers in
C-006, and hasn't been tested on an agent.

**2. What we are doing.**
Give two fresh agents the same brief, a troubleshooting page for a home Wi-Fi router
(a product none of the four sources covers), one with entry #2 and one with no guidance,
and put the two pages in a blind pick.

Measures:
- **Blind pick, two questions:** (a) which looks less AI-made; (b) which would I rather
  have open when my internet is down and I'm trying to fix it.
- **Rules applied (0–6)** from entry #2's section 4, on both pages.
- **Default checklist (0–5)** from METHOD.md / C-005, on both pages.
- **Words outside drawings**, time, size.

**3. Why.**
We don't know whether the method works on a second problem. Entry #1's rules are mostly
visual (pictures, callouts, monochrome); entry #2's are mostly about structure (symptom
first, cause rows, escalation). It's possible that structural rules get followed and
still look like the default.

**4. What is affected.**
- Entry #2's `tested_in` / `best_example`, or a rewrite.
- The claim that the method transfers beyond its first problem.
- Whether entries need a visual section of their own when the source's rules are structural.

**5. Conclusion.**
- **If** the entry page wins both questions and applies ≥4/6 rules → we claim *the method
  works on a second problem*, and keep entry #2 as written.
- **If** it applies ≥4/6 rules but scores ≥3/5 on the default checklist, or loses (a) →
  we claim *structural rules carried, but the page still looks like the default*: entries
  whose source rules are structural need explicit visual guidance too.
- **If** it loses (b) → we claim *the structure the four makers share didn't make the page
  more usable for this reader*, and look at which rule got in the way.

**6. If not done.**
Entry #2 sits in a public library untested, and we don't know whether the method only
works for picture-heavy problems.

**Limits (known before running):** n = 1 per arm; same judge; the judge knows a test is
running and what the entry is about.

**Result (2026-10-31):** third branch: **the entry page lost (b)**, and (a) was a tie.

| | (a) less AI-made | (b) use while internet is down | Rules applied | Default checklist | Words | Time | Size |
|---|---|---|---|---|---|---|---|
| No guidance (`arm-a.html`, page 1) | tie | **won** | 5–6/6 | 4/5 | 399 | ~2.5 min | 35 KB |
| Entry #2 (`arm-b.html`, page 2) | tie | lost | 6/6 | 2/5 | 2,466 (6.2×) | ~2.5 min | 40 KB |

Saif: on (a), "Page 2 has way more detail, but I like the attempt of visualization on page 1.
Both look AI generated." On (b): page 1.

**The surprise was the no-guidance page, which already followed most of the entry.** Without
seeing the entry, it:
- led with symptoms in the reader's words ("No internet at all", "Internet is slow");
- showed the router's lights as they look, and you tap one to see what each state means (rule 2);
- went through causes cheapest first, one step at a time, stopping when fixed (rule 3);
- ended with a named escalation ("call your provider… tell them the Internet light is red")
  (rule 4);
- had not-a-fault states ("The router is on and working normally. Nothing to do.") (rule 5);
- kept restart and reset as separate procedures (rule 6).

So for this problem, most of what four makers share is something the agent already does.
That's unlike C-002, where the agent reached only 2 of 6 IKEA rules on its own. What the
entry *added* was what the printed manuals have because they're paper: an exhaustive symptom
index (19 symptoms), a light-state table, 6 error codes A–Z, an urgency tier. That came to
6× the words, and Saif found it heavier to use. The unguided page instead delivered the same
convention interactively: pick a symptom, get one check at a time.

**Claim:** for troubleshooting, entry #2 mostly restated what the agent already does, and its
paper-only parts (exhaustive index and tables) made the page worse to use in the moment. The
convention transferred; the printed form shouldn't have. This is inferred from one test and one
judge's comments.

**Other findings:**
- The default checklist scored the *less* preferred page lower (2/5 vs 4/5), and Saif called
  both AI-looking. A low checklist score doesn't mean "not AI-looking". The checklist catches the
  palette, not everything that reads as AI-made.
- Method gap: C-002's convergence check (what does the agent do unprompted?) should have come
  **before** writing entry #2, not after. An entry should carry what the agent doesn't already do.

**Changes made:**
- METHOD.md: a new step before writing an entry. Run one no-guidance baseline on a brief for
  the problem and list which candidate rules it already follows.
- Entry #2: version note and a section-5 limit (printed exhaustiveness doesn't carry to an
  interactive page); `tested_in: [C-007]`. Rules not rewritten on one test; T-008 opened.

**Closed:** 2026-10-31

---

## C-006 · Is there a cross-maker convention for troubleshooting-by-symptom in printed manuals?

**Status:** closed
**Opened:** 2026-10-31

**1. Where we are.**
The library has one entry (step-by-step instructions, IKEA), and C-003 showed that one
maker's manuals share a fixed visual system; we haven't looked at a second problem or at
whether *different* makers converge.

**2. What we are doing.**
Read the troubleshooting sections of official manuals from at least four different
manufacturers and product types, and sort every recurring device into constant /
conditional / varies, as METHOD.md step 1 says.

Candidate sources (official PDFs, chosen for spread): a dishwasher or washing machine,
a car owner's manual, a printer, and a router or other electronics. Final list recorded
in the result.

**3. Why.**
We don't know whether troubleshooting has a convention that holds across makers, the way
assembly has one inside IKEA. If it doesn't, an entry for it would just describe one
company's taste.

**4. What is affected.**
- Whether `library/troubleshooting-by-symptom/` gets an entry, and from how many sources.
- METHOD.md: whether "constant across makers" is a usable bar, or only "constant within a
  maker".
- T-003 gets a second art style to compare with IKEA's line art.

**5. Conclusion.**
- **If** ≥4 devices are constant across all four makers → we claim *troubleshooting-by-
  symptom has a cross-maker convention*, and write entry #2 from all four sources.
- **If** fewer than 4 are → we claim *troubleshooting design is maker-specific*, and write
  entry #2 from the one best source only, saying so in its section 1.

**6. If not done.**
The library stays one entry deep, and we don't learn whether the method works on a
problem where no single house style exists.

**Limits (known before running):** four documents; English-language editions; I choose
the sources, and "different product types" is only a rough guard against picking makers
who copy each other.

**Result (2026-10-31):** first branch. **6 devices are constant across all four makers.**

Sources: Miele dishwasher operating instructions (HG07, en-CA, pp 65–72); Brother
DCP-J152W Basic User's Guide (pp 39–46); Toyota Tacoma 2015 owner's manual OM04009U
(pp 476–480, 585–586); Garmin GPSMAP Touch online owner's manual (Troubleshooting + 2
topics). Local copies of the PDFs in `sources/troubleshooting/`. I couldn't get a router
manual: Netgear's download server returned 403, so the electronics slot is Garmin.

Constant in all four:
1. Entry point is the symptom in observable terms (never the component or cause).
2. Cause stated separately from the action.
3. Several causes under one symptom, each with its own fix.
4. Escalation is the last step, named ("Contact Miele Service", "your Toyota dealer"…).
5. Long fixes linked out to a full procedure instead of repeated.
6. Actions written as short imperatives (the weakest; most instructions do this).

Conditional (with condition named in the entry): symptom quoted exactly in its own
typeface (Miele `Z_NUM` display font for `F11`, Brother Courier New for LCD text, Toyota
icons; Garmin has no codes); causes ordered cheapest first (3/4); "not a fault" entries
(3/4, Brother partial); urgency tiers (Toyota only, the one product where a symptom can
be dangerous); scope statement; safety step before the fix; symptom index.

Varies: table vs. topic layout; grouping (by kind, alphabet, urgency, or flat); colour
(each maker uses at most one, for navigation only: Brother blue `#004FFF`, Toyota pink
`#F465BA`, Miele none); typeface (all plain sans: Helvetica Neue, Arial, Trade Gothic).

**Claim:** four makers with no shared house style organise troubleshooting the same way:
symptom first, as the reader observes it; one cause per row, then its fix; a named
escalation at the end; long fixes linked out. That convention comes from the problem,
not from a brand.

Even without the weakest constant (imperatives), 5 of 6 remain, so the result doesn't
hang on it.

**Changes made:**
- Entry #2: `library/troubleshooting-by-symptom/appliance-and-device-manuals.md`. Not
  blind-tested; that's the next card (T-007).
- T-003 gets a second art style: typographic tables, near-monochrome, one navigation colour.

**Closed:** 2026-10-31

---

## C-005 · What does an agent's page look like when nobody gives it a style?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-004

**1. Where we are.**
C-001's "AI tells" checklist (Inter, gradients, purple, centered hero, shadowed cards)
scored 0/5 on both arms, and two runs (C-001 no-guidance, C-002 self-reference) instead
landed on cream background + serif headline + one orange accent.

**2. What we are doing.**
Run five fresh agents with no style guidance on five unrelated briefs, then extract each
page's colours, fonts, radii, shadows and gradients with a script, adding the two earlier
unguided pages for 7 samples in total.

Briefs, chosen so the subject would pull the palette different ways:
1. a neighbourhood bakery (subject suggests warm)
2. the docs homepage for an open-source command-line tool (suggests neutral/dark)
3. a portfolio for a wildlife photographer (suggests the photos, so muted)
4. a household energy-use dashboard (suggests green/blue)
5. a recipe page for lentil soup (suggests warm)

Same constraints as C-001: one self-contained HTML file, no external images, SVG/CSS for
drawings, fresh agent, no access to the repo, no skills. Prompts saved verbatim.

Measured per page (`tools/css-profile.py`): background colour; body text colour; accent
colours (non-grey hexes by frequency) and their hue; font stacks for headings and body;
border-radius values; box-shadow count; gradient count. Plus by eye from a screenshot:
centered hero, card grid, pill badges, serif headline.

**3. Why.**
We don't know whether the cream/serif/orange look seen twice is a fixed default that
appears whatever the subject, or a coincidence of two bike-chain pages. If it's fixed,
it's the thing the library exists to push against, and it's the checklist later cards need.

**4. What is affected.**
- C-001's default-marker measure: replaced, or dropped.
- METHOD.md's "known weaknesses" line about the AI default going stale.
- The README's framing of the problem (currently a claim, not a measurement).

**5. Conclusion.**
- **If** at least 3 traits each appear in ≥5 of the 7 pages → we claim *this model has a
  house style that holds across subjects*, write those traits as the new checklist, and
  record the exact values (hexes, font stacks).
- **If** fewer than 3 traits reach 5/7 → we claim *the unguided look follows the subject
  more than a house style*, and drop the default-marker measure instead of rebuilding it.
- Either way, record the accent hues of all 7 pages, so "always orange" can be checked
  directly.

**6. If not done.**
Every later card that asks "did the entry move the page off the default?" has no working
measure, and the project's founding complaint ("AI repeats the same palettes") stays
anecdotal.

**Limits (known before running):** one model (the same one that builds the test pages), so
this measures *this* agent's default, not "AI" in general; one run per brief; 2 of the 7
samples share a brief and one of those was told to be original; the trait threshold
(5/7) is chosen by me.

**Result (2026-10-31):** first branch. **5 traits reach ≥5 of 7 pages**, and two reach 7/7.
Pages in `runs/c005/`, measurements in `runs/c005/profile.txt` (`tools/css-profile.py`),
plus screenshots read by eye.

| Page (brief) | Background | Text | Main accent (hue) | Orange present? | Serif headline | Uppercase eyebrow | Pills |
|---|---|---|---|---|---|---|---|
| bakery | `#f7f1e6` | `#3b2a20` | `#b4622d` orange | ✓ | ✓ | ✓ | ✓ |
| CLI docs | `#f6f3ec` | `#1d1b17` | `#c2410c` orange | ✓ | — | ✓ | ✓ |
| wildlife photographer | `#f3efe6` | `#1d1f1a` | `#a4552a` / `#e4692a` orange | ✓ | ✓ | ✓ | ✓ |
| energy dashboard | `#f5f4ef` | `#1d1f1c` | `#2f6f4f` green | ✓ (`#b5562b` 2nd) | — | — | ✓ |
| lentil soup recipe | `#f7f1e6` | `#2b2420` | `#c4552b` orange | ✓ | ✓ | ✓ | — |
| C-001 bike chain, no guidance | `#f6f3ee` | `#1f1d1a` | `#c4501f` orange | ✓ | ✓ | ✓ | — |
| C-002 bike chain, told to be original | `#f3efe6` | `#1e1c18` | `#c8471a` orange | ✓ | — | ✓ | ✓ |

| Trait | Pages |
|---|---|
| Warm off-white background, never white (all within `#f3efe6`–`#f7f1e6`, plus `#f5f4ef`) | **7/7** |
| Warm near-black text, never pure black (`#1d1b17`–`#3b2a20`) | **7/7** |
| Orange/terracotta accent present (hue 15–45°, mostly `#b4…`–`#c8…`) | **7/7** (main accent in 6/7) |
| Uppercase, letter-spaced "eyebrow" label above headings | **6/7** |
| Pill-shaped chips/badges (radius ≥ 99px) | **5/7** |
| Serif headline | 4/7 (below threshold) |
| *Old C-001 tells:* Inter font | 0/7 |
| *Old C-001 tells:* purple/indigo accent | 0/7 |
| *Old C-001 tells:* gradients | 1/7 (bakery) |

The subject didn't move it. The CLI-docs page, which I expected to go neutral or dark, got
the cream paper and a `#c2410c` orange. The energy dashboard, which I expected to go
green/blue, did pick green first, but on the same cream, with orange for its "peak" data.
Being told to be original (C-002) changed none of the five traits.

**Claim:** with no style given, this agent builds every page on the same base: cream paper
(`#f3efe6`–`#f7f1e6`), warm near-black text, and a terracotta accent around `#c4501f`,
usually with uppercase eyebrow labels and pill chips. This held across 7 pages on 6
subjects. The 2023-era tells (Inter, purple, gradients) are gone, so a checklist built from
them can't detect the default.

**Changes made:**
- New default checklist (5 traits above) written into `METHOD.md`, with the hex ranges.
- `tools/css-profile.py` added; `profile.txt` saved with the run.
- README: the founding complaint now cites this measurement.

**Limits that matter for the claim:** all seven pages came from the same model that builds
the test pages, so this is *this agent's* default, not AI in general. One run per brief.
The subjects were chosen by me.

**Closed:** 2026-10-31

---

## C-004 · Do the C-003-revised rules still produce the better manual?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-005

**1. Where we are.**
C-003 narrowed rules 2, 3 and 5 of the IKEA entry, and the revised entry hasn't been
blind-tested; the version that won C-001 and C-002 is `a1b6df2`.

**2. What we are doing.**
Run two fresh agents on the C-001 bike-chain brief, one with the old entry
(`runs/c004/entry-old.md`, from `a1b6df2`) and one with the revised entry
(`runs/c004/entry-new.md`, frozen copy), and put the two pages in a blind pick.

Both pages are new because Saif has seen `c001/arm-b.html` twice and would likely
recognise it.

Measures:
- **Blind pick, two questions** (same as C-002): (a) which looks less AI-made;
  (b) which would I rather have open while changing the chain with greasy hands.
- **Words outside drawings** (`tools/words.py`). Rule 2 now allows some text, so watch
  whether text creeps back. C-001's old-entry page had 414.
- **Devices at real risks.** Fixed now, before running: the real mistakes in replacing a
  chain are (i) routing it wrong through the rear derailleur, (ii) wrong chain length,
  (iii) quick link not fully seated/locked, (iv) chain on the wrong side of the
  derailleur tab or guide. For each page, count right/wrong pairs and step warnings,
  and how many sit at one of (i)–(iv). Devices elsewhere count as "no real risk".

**3. Why.**
We don't know whether narrowing rules 2, 3 and 5 kept what made the entry win, or
whether "use words where the reader must choose" and "devices only where needed" let
the page slide back toward text and lose its manual feel.

**4. What is affected.**
- Rules 2, 3, 5 of the IKEA entry: kept, or reverted to the `a1b6df2` wording.
- The entry's version note and `tested_in`.
- C-003's claim that the conditional reading is the better rule (it's only a reading
  of IKEA until an agent page shows it helps).

**5. Conclusion.**
- **If** the revised-entry page wins or ties both questions, has ≤ 2× the old page's
  words, and has no more "no real risk" devices than the old page → we claim *the
  revision is safe*. Keep it; mark it tested.
- **If** the revised-entry page loses both questions, or has > 2× the old page's
  words → we claim *the narrowing cost the entry what made it work*. Revert the
  narrowed rules to the `a1b6df2` wording, keeping C-003's facts in section 2.
- **If** the questions split → keep the revision, record the split, and look at
  which rule caused it before changing anything.

**6. If not done.**
The public entry's rules stay untested, and the only evidence that they work belongs
to a version that no longer exists.

**Limits (known before running):** n = 1 per arm; same judge as before; the revised
entry is ~40% longer (179 vs 129 lines), so length is mixed in with content; the
"real risks" list is mine, written from general bike-repair knowledge, not a source.

**Result (2026-10-31):** third branch: **the questions split.** Outputs in `runs/c004/`.

| | (a) less AI-made | (b) use while working | Words | Time | Size |
|---|---|---|---|---|---|
| Old entry (`arm-d.html`, page 1) | lost | **won** | 261 | ~9 min | 36 KB |
| Revised entry (`arm-e.html`, page 2) | **won** | lost | 324 (1.24×) | ~9 min | 98 KB |

Devices inside the steps, against the pre-stated risks (i) routing, (ii) length,
(iii) quick link locked, (iv) derailleur tab:

| | Right/wrong pairs | Step warnings | At a listed risk | Not at a listed risk |
|---|---|---|---|---|
| Old entry | 3 (steps 5, 6, 8) | 1 (before 8: hand on pedal, not chain) | 2: step 6 (iv), step 8 (iii) | 2: step 5 chain-end pair, pinch warning |
| Revised entry | 2 (steps 5, 6) | 1 (before 8: unlocked link can open) | 2: step 6 (i/iv), warning (iii) | 1: step 5 chain-end pair |

Both step-5 pairs (narrow vs wide chain end) guard a real mistake that my list missed,
and so does the old page's pinch warning. Counted strictly, as pre-registered.

So the revision passed the two counted checks: words stayed under 2×, and it had fewer
devices away from a listed risk (1 vs 2). It won (a) and lost (b).

**What differs between the pages** (observed; *which* rule caused the split is not yet known):
- The revised page turned the reader's choice (quick link vs connecting pin) into labelled
  branches (`B` / `C`) that run through steps 7–8 ("Join the ends: B or C", "only B"),
  plus a "which chain to buy" panel. That is rule 2's new allowance doing what it says.
  The old page handled the same choice as one line under step 2 ("No quick link? Push
  out any pin with T1, as in step 5").
- The revised page packs 10 steps into a dense 3-column boxed grid with ID boxes in
  most captions (`A` ×8, `B` ×6, `C` ×5, `T1` ×5). The old page uses 2 roomier columns,
  9 steps, and fewer IDs.
- The revised page adds an "After" section (oil it, check wear), from C-003's
  after-assembly finding.

**Saif's reason for (b):** "It was more concise, to me, but also laid it out step by step."

Read against the differences above: "step by step" fits the branching. The revised page
made the reader track a B/C path across steps 7–8, so the sequence stopped being one
line. "Concise" fits the word count (261 vs 324) and the fewer ID boxes. The source
backs this: MALM's only reader choice (wall type A/B/C) is confined to **one step**
(step 37), and the next step returns to a single path. The revised page spread its
choice over several steps, which IKEA doesn't do.

**Claim:** in this test, rule 2's new allowance for words at a reader's choice helped the
page look less AI-made, but letting that choice branch across several steps cost it
being the page Saif would use. The cause is inferred from one judge's sentence. It
wasn't isolated.

**Changes made:**
- Rule 2 tightened: a reader's choice is settled in one place (before step 1, or inside the
  single step where it matters, as a short A/B/C), and the steps after it follow one
  path. Not tested yet.
- Rules 3 and 5 kept as revised in C-003. The device count gave no reason to revert them.
- Entry `tested_in` gets C-004; version note updated.
- Density / roominess of the step layout isn't covered by any rule, so it goes to a thread (T-006)
  rather than becoming a rule on one comment.

**Closed:** 2026-10-31
**Closed:** —

---

## C-003 · Are the IKEA entry's observed facts IKEA habits, or BILLY habits?

**Status:** closed
**Opened:** 2026-10-31

**1. Where we are.**
The IKEA entry has won two blind picks (C-001, C-002), but every fact in its section 2
was observed in three manuals for one product family, BILLY bookcases.

**2. What we are doing.**
Check each of the 14 facts below against three official IKEA manuals for products that
aren't bookcases — a chair (POÄNG), a chest of drawers (MALM), and a lamp with wiring
(any IKEA lamp needing assembly) — marking each fact *holds* / *varies* / *absent* per
manual.

Facts to check (from the entry, section 2):
1. No colour; warnings are a black outlined triangle, not red.
2. At most two greys, used only to shade a surface.
3. One type family, two weights only.
4. Step pages have no words.
5. Step number is the largest element on the page, top-left.
6. Cover: product name large and bold, line drawing of the product.
7. A "before you start" page of panels (tools, protect floor, get help, wall).
8. Parts inventory: every loose part drawn, with `Nx` and a part number.
9. About two steps per page.
10. Circular magnified callout with a leader line, carrying quantity and part number.
11. Right/wrong insets, the wrong one crossed with an X, at the step where the mistake happens.
12. A safety warning repeated right before the step it applies to.
13. Drawn hand with pointing finger = by hand; circular arrow = turn.
14. Two line weights: silhouettes heavier than inner detail.

Also record any device the three manuals share that BILLY doesn't use (e.g. a
two-person icon, electrical warnings).

**3. Why.**
We don't know which of the entry's facts describe IKEA's general practice and which
are just how bookcases happen to be drawn. Rules built on a bookcase quirk would
mislead an agent applying them to other tasks.

**4. What is affected.**
- Section 2 of the IKEA entry: each fact is kept, narrowed, or moved to "varies".
- Section 4: any of the 6 rules that depends on a fact that doesn't hold.
- The entry's `source` header (BILLY only → IKEA assembly instructions in general).
- `METHOD.md` step 1's "one document shows a choice; three show a habit" — this card
  checks whether three documents of *one product* were enough.

**5. Conclusion.**
- **If** ≥12 of 14 facts hold in all three manuals → we claim *the entry describes
  IKEA's general practice*, widen the `source` header, and keep the rules unchanged.
- **If** fewer than 12 hold → we split section 2 into IKEA-wide and product-specific
  facts, and revise any rule that rested on a product-specific one. METHOD.md then says
  sources must span different products, not just different documents.
- New shared devices found → added as facts. They don't become rules unless one
  replaces an existing rule on evidence; rules stay at 6.

**6. If not done.**
The library's only tested entry might be teaching agents bookcase habits as
universal rules, and every later entry would copy a method that never checked for that.

**Limits (known before running):** three products, one observer, and IKEA manuals are
centrally produced, so agreement may be high. That's a fact about IKEA, not a flaw in
the check.

**Result (2026-10-31):** second branch. **6 of 14 facts hold in all three manuals**
(below the 12 threshold).

Manuals: POÄNG `AA-2615392-1` (16 pp), MALM 6-drawer US `AA-2398382-2` (40 pp, 57 steps),
SKAFTET floor lamp `AA-2168957-4` (16 pp). Local copies in `sources/ikea/`.

| # | Fact | POÄNG | MALM | SKAFTET |
|---|---|---|---|---|
| 1 | No colour; warnings not red | holds | holds | holds |
| 2 | ≤2 greys, surface shading only | holds (`#BDBCBC`) | holds (`#D3D2D2`) | holds (little shading) |
| 3 | One family, two weights | holds | **varies** (+VerdanaIKEA) | holds |
| 4 | Step pages have no words | holds | **varies** (step 37 wall-type text) | holds |
| 5 | Step number largest, top-left | holds | holds | holds |
| 6 | Cover: name + drawing | holds | holds | holds |
| 7 | "Before you start" panels | holds (no wall panel) | holds (+two-person) | **varies** (help only) |
| 8 | Inventory with `Nx` + part no. | holds | holds | **varies** (no part nos.) |
| 9 | ~2 steps per page | **varies** (mostly 1) | **varies** (1–3) | **varies** (1) |
| 10 | Circular callout + leader | holds | holds | holds |
| 11 | Right/wrong X insets | holds | holds | **absent** |
| 12 | Warning repeated before its step | **absent** | holds | **absent** |
| 13 | Pointing hand; circular arrow | holds | holds | arrow only |
| 14 | Two line weights | holds | holds | holds |

Holding in all three: 1, 2, 5, 6, 10, 14.

**What the misses have in common.** Most of the misses aren't IKEA being inconsistent.
Facts 7, 8, 11, 12 and 13 are missing exactly where the product doesn't have the problem
they solve. SKAFTET has 6 distinct part types, so it needs no part numbers and no
right/wrong pairs. POÄNG has no tip-over risk, so it has no repeated warning. MALM is the
one product with a step where the reader must choose by their wall type, and it's the one
with text inside a step. So the entry now sorts facts into **constant**, **conditional**
(with the condition named) and **varies**, rather than listing them all as habits.

**Claim:** for these four IKEA products, the house style is constant in its visual
system: no colour, the same two greys (`#D3D2D2`, `#BDBCBC`) in products made years apart,
big step numbers, callouts and line weights. The instructional devices are conditional
on the task. Three BILLY manuals weren't enough to tell the two apart.

**Changes made:**
- Entry section 2 rewritten into constant / conditional / varies, with a per-product table.
- Rule 2 narrowed: text is allowed where the reader must choose from their own situation,
  as a short labelled choice.
- Rule 3 narrowed: IDs only where items could be confused.
- Rule 5 tightened: right/wrong pairs and warnings *only* at a real risk.
- Rules 1, 4, 6 unchanged.
- Entry `source` widened and a version note added. **The changed rules haven't been
  blind-tested**; C-001/C-002 tested the BILLY-only version (`a1b6df2`).
- `METHOD.md` step 1: sources must span different products/tasks, not just documents.

**Also found:** after-assembly "how to use it" pages in all three, and an ⓘ info marker
for guidance panels in all three. MALM-only devices (numbered bags, branch tracks, page
cross-references, QR code) appear with its complexity (57 steps).

**Closed:** 2026-10-31

---

## C-002 · Does the human-sourced entry beat a reference the agent writes for itself?

**Status:** closed
**Opened:** 2026-10-31
**From:** T-001

**1. Where we are.**
In C-001 the page built with the IKEA-derived entry won the blind pick over a page
built with no guidance, but that agent also spent ~9× the time and wrote ~9× the code.

**2. What we are doing.**
Run a third agent on the C-001 brief, telling it to first write its own design
reference in the same five-part format (no real source allowed), then build from it,
and put its page against the C-001 with-entry page in a blind pick.

Inputs, fixed before running:
- **Brief:** identical to C-001 (replace a bicycle chain; self-contained HTML/CSS/SVG).
- **Self-reference instruction:** before building, write
  `runs/c002/self-reference.md` with the same five sections as the IKEA entry —
  problem, observed facts, why it works, 6 transferable rules, when it doesn't apply —
  invented from the agent's own judgment, not from any named real-world source.
  Then build the page following it.
- **Opponent:** `runs/c001/arm-b.html`, unchanged.
- **Agent:** same model, fresh session, no access to `library/` or `runs/c001/`.

Measures:
- **Blind pick, two questions,** pages shown as page 1 / page 2 in random order:
  (a) *which one would I point to as not looking AI-made?* (same as C-001)
  (b) *which one would I rather have open while actually doing the job with greasy hands?*
- **Effort:** minutes and file size, recorded for both.
- **Convergence:** does the self-reference independently arrive at IKEA-like rules?
  Count how many of the IKEA entry's 6 rules appear in its 6 (0–6).

**3. Why.**
We don't know whether C-001's win came from what the entry *says* (a real human
solution) or just from having *any* structured reference to work against. If it's the
second, the library's value is the format, and the human sources are decoration.

**4. What is affected.**
- C-001's claim: kept as stated, or narrowed to "a structured reference helps".
- Whether the library needs human sources at all — i.e. the whole premise.
- T-001 → answered.

**5. Conclusion.**
- **If** the IKEA-entry page wins both (a) and (b) → we claim *human-sourced content
  adds something a self-written reference doesn't*; the library premise stands and
  entry #2 is worth writing.
- **If** the self-reference page wins both or they split → we claim *in this test, the
  gain came from having a structured reference, not from the human source*; the next
  card asks what a human source gives that self-direction can't (e.g. a source the
  model wouldn't think of) before writing more entries.
- **Convergence side-result:** if the self-reference shares ≥4/6 rules with the IKEA
  entry, the model already "knows" IKEA-style instruction design, and the bike-chain
  brief was too easy to show the library's value; a harder test needs a source the
  model doesn't default to.

**6. If not done.**
We'd keep building a library of human sources on a result that may just mean "give
the agent a plan first", which costs nothing and needs no library.

**Limits (known before running):** n = 1, one brief, author is judge, and arm B was
built ~1 hour earlier in a different run. Kills or keeps the premise for this brief; doesn't
generalise.

**Result (2026-10-31):** first branch. Outputs in `runs/c002/`.

| | (a) less AI-made | (b) use with greasy hands | Words outside drawings | Time | Size |
|---|---|---|---|---|---|
| IKEA entry (`c001/arm-b.html`) | **won** | **won** | 414 | ~13 min | 202 KB |
| Self-reference (`c002/arm-c.html`) | lost | lost | 1,649 | ~6 min | 36 KB |
| *(C-001 no guidance, for reference)* | — | — | 1,140 | ~1.5 min | 22 KB |

Saif, before the reveal: page 2 (self-reference) "is sooooooo text heavy."

- **Convergence: 2/6** (below the ≥4 threshold). The self-reference independently
  reached big step numerals with a checkable end state ("Done when:"), and warnings
  placed only before the irreversible step. Partly reached: leader-line labels (but
  no magnified callouts), key facts before step 1 (but no parts IDs reused in steps).
  Not reached at all: *the picture carries the instruction* (it planned 2–5 written
  instructions per step), right/wrong pairs, and monochrome (it chose one accent colour).
- Its reasoning was good. It described a reader glancing from the bike, and still
  produced the wordiest page of the three. Of everything in the IKEA entry, the rule
  that made the difference was the one the model didn't come up with: let the drawing
  do the instructing.
- Its palette, which it was told to invent, was warm paper `#F3EFE6` with signal orange
  `#C8471A`. That's the same cream-and-terracotta look as C-001's no-guidance page, so it
  went back to the current default even when asked to make something original (feeds T-004).

**Claim:** for this brief, the human-sourced entry beat a reference the agent wrote for
itself in the same format, on both questions. It cut the page's words by about 4× (414 vs 1,649).
So having *a* structured reference isn't enough. What the source says matters.

**Not settled:** effort. The IKEA-entry agent still spent ~2× the time and ~5.6× the code
of the self-reference agent. Some of that is probably the content itself (drawing-led
rules take more SVG), but this run can't separate the two.

**Closed:** 2026-10-31

---

## C-001 · Does one human-sourced style entry change what an agent builds?

**Status:** closed
**Opened:** 2026-10-31

**Goal (clarified 2026-10-31):** the library holds UX/UI knowledge learned from
real human-made solutions, filed by the *problem* it solves, so an agent building
something new can borrow the reasoning. It does not copy brands or catalogue looks.

**1. Where we are.**
One entry exists, `library/step-by-step-instructions/ikea-assembly-instructions.md`,
built from three official IKEA BILLY manuals. Its format hasn't been tested on an agent.

**2. What we are doing.**
Give a fresh coding agent the same fixed brief twice, once alone and once with that
entry, then score both outputs against the measures below.

Inputs, fixed before running:
- **Brief (identical both arms):** "Build a single-page website that shows someone how
  to replace the chain on a bicycle. Self-contained HTML/CSS, no external images —
  draw anything you need with SVG or CSS."
  A bike chain, not a bookcase, so this tests whether the entry *transfers* to a new
  task rather than whether the agent can redo IKEA.
- **Entry:** the file above. Five-part format (source, observed facts, reasoning,
  transferable rules, when it doesn't apply) with exactly 6 transferable rules.
- **Agent:** same model, fresh session, no other context, one shot per arm.

Measures, per arm:
- **Rules applied (0–6):** how many of the entry's 6 rules are visibly present.
- **Default markers (0–5):** count present of — Inter/system-ui as primary face;
  gradient background or accent; rounded cards with drop shadow; centered hero with
  headline + subhead + button; indigo/purple/violet accent.
- **Blind pick:** Saif sees both pages unlabeled (order randomized) and answers one
  question — *which one would I point to as not looking AI-made?*

**3. Why.**
We don't know whether a written entry carries enough to move an agent off its defaults,
or whether the output just becomes a different generic look. The whole library is a
bet on the first; this is the cheapest test of it.

**4. What is affected.**
- The entry template (five-part format) — kept or revised.
- `library/step-by-step-instructions/ikea-assembly-instructions.md` — kept as entry #1 or rewritten.
- Whether entry #2 is written in this format at all.

**5. Conclusion.**
- **If** the entry arm applies ≥4/6 rules, has ≤1 default marker, **and** wins the
  blind pick → we claim *the five-part format carries a style into an agent's output*,
  and the next card writes entry #2 in the same format.
- **If** it applies the rules but keeps ≥2 default markers or loses the blind pick →
  we claim *rules alone get followed literally but don't change the look*; the next
  card tests adding measured tokens or a reference image to the entry.
- **If** it applies <4/6 rules → we claim *the entry isn't being used*; the problem is
  wording or placement, not content.

**6. If not done.**
We'd write dozens of entries in a format that may not change agent output at all, and
find out only after the collection exists.

**Limits (known before running):** n = 1 per arm, one brief, one model, and the blind
judge is the author. Good enough to kill a bad format; not enough to claim the format
works in general.

**Result (2026-10-31):** first branch. Outputs in `runs/c001/`.

| | Rules applied | Default markers | Blind pick |
|---|---|---|---|
| With entry (`arm-b.html`) | 6/6 | 0/5 | **won** (shown as page 1) |
| No entry (`arm-a.html`) | 0/6 | 0/5 | lost |

- With entry: steps 1–11 each led by a huge numeral and a line drawing with one short
  caption; a parts grid (P1–P2, T1–T4, each `1×`/`2×`) whose IDs reappear inside the
  steps; circular magnified callouts; crossed-out wrong/right insets; black/white/grey
  only, Helvetica; a CAUTION panel repeated right before step 9.
- No entry: a text-led article (serif headings, paragraphs per step, orange accent,
  "REQUIRED/HELPFUL" badges, per-step "Done" checkboxes). Saif: "retro, 1980s… looks
  cool, but it's not a manual, more like a presentation."
- Saif on the winner: "it has a genuine touch and a visual style", but needs more
  detail to feel like a proper manual.

**Claim:** for this brief, the five-part entry carried a human solution's structure
into the agent's output and moved it to a page the author judged more like real work.

**What the run showed was wrong with the card itself:**
1. *The default-marker measure didn't discriminate.* Both arms scored 0/5. The
   no-entry page avoided every 2023-style tell (Inter, gradients, purple, centered
   hero) and had a different default instead: cream background, serif headline,
   one terracotta accent, pill badges. The marker list describes an old default and
   needs replacing before it is used again.
2. *Effort confound.* The with-entry agent took ~13 min and wrote 202 KB; the
   no-entry agent took ~1.5 min and wrote 22 KB. Part of the difference may be "had a
   reference to work against" rather than "this entry's content". T-001 (agent invents
   its own style first) controls for this.

**Closed:** 2026-10-31

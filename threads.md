# Threads

### T-001 · Does a human-sourced entry beat an agent told to invent its own distinctive style?

**Status:** answered
**Parent:** C-001
**Opened:** 2026-10-31
**Question:** C-001's baseline is "no guidance". The harder baseline is "be distinctive,
design your own style system first" — if that does as well as a real entry, the library's
value is just *any* specific instruction, not human sources.
**Answer:** C-002 — human entry won both blind questions vs a self-written reference in the same format; 414 vs 1,649 words. Effort confound not fully removed (see CARD.md).

### T-002 · How should the library be browsable by source ("everything from IKEA") as well as by problem?

**Status:** answered
**Parent:** C-001
**Opened:** 2026-10-31
**Question:** Entries are filed `library/<problem>/<source>.md`, which suits agent lookup but scatters one source across folders. Proposed: frontmatter (`source`, `source_family`, `problem`, `also_teaches`, `patterns`) and a generated index later; don't fix the problem/pattern lists until ~5 entries exist. Apply only after C-001 arm B finishes, so the entry isn't edited mid-test.
**Answer:** Header added to `library/_template.md` and the IKEA entry (2026-10-31). No generated index yet — wait for ~5 entries.

### T-003 · Should art style be its own axis, separate from the problem an entry solves?

**Status:** answered
**Parent:** C-001
**Opened:** 2026-10-31
**Question:** In C-001 the no-entry page had a coherent art style (Saif: retro, 1980s, "cool") that was wrong for the job (reads as a presentation, not a manual). Suggests purpose and art style vary independently: an entry should say which art style fits its problem and why, and the library may need art styles classified on their own (e.g. technical line art vs. editorial vs. retro print). Candidate `art_style` field in the T-002 header.
**Answer:** C-008 — yes. IKEA's visual system alone (library/art-styles/) won both blind questions on a router page, same length as the unguided one. Style pulled some structure with it (numbered picture panels).

### T-004 · Replace C-001's default-marker checklist with the current AI default

**Status:** answered
**Parent:** C-001
**Opened:** 2026-10-31
**Question:** The 2023-style tells (Inter, gradients, purple, centered hero) scored 0 on both arms. The no-entry default seen was cream + serif headline + one terracotta accent + pill badges. Need a list built from several no-entry runs, not one, before reusing the measure.
**Answer:** C-005 — 5-trait checklist in METHOD.md: cream bg 7/7, warm near-black text 7/7, terracotta accent 7/7, uppercase eyebrow 6/7, pills 5/7.

### T-005 · Do the C-003-revised rules still win a blind pick, and does "device only when needed" show up?

**Status:** answered
**Parent:** C-003
**Opened:** 2026-10-31
**Question:** Rules 2, 3, 5 were narrowed after C-003 but never blind-tested. Rerun C-001's brief with the revised entry against `runs/c001/arm-b.html`: does it still look like a manual, and does it drop devices where the bike-chain task doesn't need them (e.g. part IDs on a 3-item inventory)?
**Answer:** C-004 — split. Revised won "less AI-made", old won "would use" ("more concise… step by step"). Rule 2 tightened: settle a reader's choice in one place.

### T-006 · Does step-layout density (columns, boxes, ID tags per caption) change which page people would use?

**Status:** open
**Parent:** C-004
**Opened:** 2026-10-31
**Question:** C-004's preferred page used 2 roomy columns and few ID tags; the other used a dense 3-column boxed grid with IDs in most captions. No rule covers layout density, and one comment ("more concise") isn't enough to write one.
**Answer:** —

### T-007 · Does the troubleshooting entry beat the default on a software troubleshooting page?

**Status:** answered
**Parent:** C-006
**Opened:** 2026-10-31
**Question:** Blind-test entry #2 the way C-001 tested entry #1, on a brief the sources don't cover (e.g. a troubleshooting page for a web app or a home Wi-Fi router), against a no-guidance page; score with the C-005 default checklist too, since AI troubleshooting pages are typically accordions on cream.
**Answer:** C-007 — entry page lost "would use"; (a) tie ("both look AI generated"). Unguided page already followed 5–6/6 rules, interactively; the entry added printed-manual exhaustiveness (6× words).

### T-008 · What does a troubleshooting entry need to carry that the agent doesn't already do?

**Status:** open
**Parent:** C-007
**Opened:** 2026-10-31
**Question:** The unguided agent already applies symptom-first, cause-order, escalation and not-a-fault. Saif liked its "attempt of visualization" but called both pages AI-looking. Candidates the entry could carry instead: the visual language (both pages still look AI-made), and the medium choice (reference vs one-step-at-a-time). Needs a baseline-first pass (METHOD 2b) before rewriting.
**Answer:** — (C-008 suggests: pair the existing structure rules with an art-style file; test that pairing before adding more structure.)

### T-009 · What, specifically, makes Saif read a page as AI-made?

**Status:** answered
**Parent:** C-009
**Opened:** 2026-10-31
**Question:** The palette checklist (C-005) didn't predict Saif's judgement in C-007 or C-009. Show Saif the pages judged so far (winners and losers) and have them mark what gives each away — specific elements, not overall impressions — then turn those into a checklist built from a human judge rather than from unguided output. Candidates already suggested: drawing-led vs. typographic styles (C-008 vs C-009), familiar docs furniture, broken layout.
**Answer:** C-010 — judge's checklist in METHOD.md. No palette trait named; emptiness/cold finish named on both human-style pages.

### T-010 · What does "human touch" look like on a web page, in a form an agent can follow?

**Status:** answered (partly)
**Parent:** C-010
**Opened:** 2026-10-31
**Question:** Saif's tells point to what's missing: texture and marks in drawings ("streaks, flares"), a real header that orients you, a voice that isn't enthusiastic, density between empty and wall-of-text. Find human-made web or print sources that have these (e.g. hand-drawn or textured technical illustration, editorial headers, plain-spoken copy) and test whether adding them to the line-art style fixes the "cold and empty" reading.
**Answer:** C-011 — PS Magazine style won both picks vs line art. Per-page tells not yet collected.

### T-011 · Can the PS-style page keep its human touch and still be easy to navigate?

**Status:** open
**Parent:** C-011
**Opened:** 2026-10-31
**Question:** Saif preferred the PS page but found its technical details "a bit harder to navigate" than the clean line-art page. Also still owed: Saif's per-page tells for C-011 (runs/c011/blind/), to see which C-010 tells survived.
**Answer:** —

### T-012 · Could procedural "mark-making" treatments (like Lumenary's) supply the texture agents can't draw by hand?

**Status:** answered (partly)
**Parent:** T-010
**Opened:** 2026-11-16
**Question:** Top-layer test (METHOD.md "Two layers"). Take a page the bottom layer already got right (C-011's PS-style winner) and run its drawings through a matching treatment (ink/hatching, spot-colour print). Does the "polygon-ish, no streaks, no flares" tell go away in a blind pick, without the page reading as filtered? Inspiration: Lumenary (lumenary-studio.vercel.app, Mursal Furqan Kumbhar), 214 browser-only treatments with the maths written out.
**Answer:** C-012 — treated page won both looks questions, but the judge called its drawings filtered.

### T-013 · What stops the press treatment reading as "filtered"?

**Status:** open
**Parent:** C-012
**Opened:** 2026-11-16
**Question:** C-012's treated drawings read as printed and also as an effect. Candidates to test one at a time against the C-012 treated page: (1) uneven strength across drawings, as across a real press sheet; (2) treating the body text too, so nothing on the page is crisper than the ink; (3) protecting small lettering from ink spread; (4) giving the agent a plain flat drawing to print, instead of printing art that already fakes hand-made wobble.
**Answer:** — (C-013: Lumenary's risograph model read as *more* filtered than `press`, equal on the other questions. Added candidate (5): print ink at full density; `riso`'s lighter lines may read as processing.)

### T-014 · Does the engine plus an art-style file move the whole page, not just its pictures?

**Status:** open
**Parent:** C-014
**Opened:** 2026-11-16
**Question:** C-014's engine pages kept the cream/serif/uppercase-label base around better pictures. Give an agent both the engine and a style file (e.g. the PS hand-inked style, whose file already names a candidate treatment) and blind-pick against C-014's engine-only page for the same brief.
**Answer:** —

### T-015 · What do people other than Saif pick?

**Status:** open
**Parent:** C-014
**Opened:** 2026-11-16
**Question:** Every pick so far has one judge. Saif: "we can explore more usages and see what people would like." Run the existing blind pairs (C-008, C-011, C-014) past a few other people, including designers, and check whether their picks agree with his.
**Answer:** —

### T-016 · How far does the atlas's lean toward India come from the sources rather than the subject?

**Status:** open
**Parent:** C-015
**Opened:** 2026-11-22
**Question:** C-015's elements are attested for India 504 times against Pakistan 165, Bangladesh 65, Nepal 53, Bhutan 31
and the Maldives 9, all from English Wikipedia. Re-enumerate the thinnest countries from other sources (the official
geographical-indication registers, national craft bodies, museum collections searched by country, Wikipedias in Urdu,
Sindhi, Punjabi, Bengali, Nepali and Sinhala) and see how much each count moves.
**Answer:** partly, by C-016: English Wikipedia undercounts Pakistan's textiles and dress by at least 56 % (45 elements
from other sources, 41 of them outside the regional Wikipedias). Whether India's lead is the sources' or the subject's
waits on the same sweep for India (T-020).

### T-017 · Do the first-pass items C-015 never queried exist under other names?

**Status:** open
**Parent:** C-015
**Opened:** 2026-11-22
**Question:** About 40 first-pass items found no source (`atlas/unattested.md`), and some were never queried for lack
of budget (railway stations, teak, painted facades, surahi, cinema hoardings). Query each by its other names before
calling it unattested.
**Answer:** —


### T-018 · Does a language model's unaided knowledge of the subcontinent's made things fall off outside India, beyond what the sources already lack?

**Status:** open
**Parent:** C-015
**Opened:** 2026-11-22
**Question:** The atlas now has a source-backed list of elements per country. Ask models with no tools to list one
domain's elements for each country (textiles and dress for India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka),
score their recall against the atlas, and correct for how much each country's sources hold (C-016). A recall gap that
survives the correction is evidence about the model, not the encyclopedia. The planned "unguided default" card
(`docs/architecture.md` section 9) is its image-side twin. Literature to check first, cited from memory: benchmarks of
everyday cultural knowledge such as BLEnD (2024), and studies of stereotyping in image generators.
**Answer:** —

### T-019 · Which physical processes make the atlas's elements, and which of them already have a model?

**Status:** open (the card after C-016)
**Parent:** C-015
**Opened:** 2026-11-22
**Question:** Build the first `processes/index.md` (`docs/architecture.md` section 7b): list the physical processes
behind Lumenary's 214 entries and patternbook's own treatments, then give each of the atlas's 755 elements its
process (or "no page yet"), and sort it as a surface look, a pattern or a form. Pairings to check rather than assume:
kantha and running stitch (sashiko's model), dabu and resist dyeing (batik's), blue pottery and painting on tin glaze
(Delft's, Hala's), the shadow puppets of Andhra and Kerala and pierced, lit hide.
**Answer:** —

### T-020 · Run C-016's sweep for India, so the India-to-Pakistan ratio can be compared before and after

**Status:** open
**Parent:** C-016
**Opened:** 2026-11-22
**Question:** C-016 had no control arm. Re-enumerate India's textiles and dress from the same kinds of sources (India's
GI register of 822, the textile and dress entries in its official list; Hindi, Bengali, Tamil, Gujarati and other
Indian-language Wikipedias; colonial district gazetteers and provincial monographs for places now in India), class
each element new / newly Indian / confirmed / unclear as C-016 did, and compare India's rise with Pakistan's 56-62 %.
If India rises by about as much, the lean is mostly the subject's (or every source's); if by much less, English
Wikipedia was the main cause.
**Answer:** —

### T-021 · How should the atlas show a craft that both sides of a border have notified or registered?

**Status:** open
**Parent:** C-016
**Opened:** 2026-11-22
**Question:** Azad Kashmir's notified GIs (pashmina, sozni, kani, papier-mâché) carry the same names as India's
Kashmir GIs. The atlas names regions historically and by modern country together; it needs a rule for one element
claimed by two registers, stated neutrally, with both registrations recorded and neither preferred.
**Answer:** —

### T-022 · What lets a bagh cover its ground entirely, when darning leaves its pick-ups bare?

**Status:** open
**Parent:** C-021
**Opened:** 2026-11-22
**Question:** `counted-darning` with a float of 5 and a pick-up of 1 leaves 18 % of a bagh's ground bare, where sources
describe bagh as covering the ground entirely. Two explanations, not yet tested: bagh's floats are much longer than its
pick-ups, on a finer khaddar; or untwisted floss spreads along the stitch over the pick-up. Measure both in photographs
of real bagh once the atlas has samples (float and pick-up lengths in ground threads; how much ground shows), then
model the floss's spread if the counts alone don't explain it.
**Answer:** —

### T-023 · How deep must indigo be before madder over alum on it reads blue rather than violet?

**Status:** open
**Parent:** C-024
**Opened:** 2026-11-22
**Question:** `dye-baths` gives violet (hue 300) after one indigo bath and dark blue (hue 242) after two, because its
absorbances were set by eye. Find measured absorbance of indigo and of alizarin on alum (reflectance curves of dyed
cotton), set `ABSORB` from them, and compare with photographs of cloth overdyed in that order.
**Answer:** —

### T-024 · What sets the share of a dabu's resist that its cracks let indigo into?

**Status:** open
**Parent:** C-024
**Opened:** 2026-11-22
**Question:** the model's veins cover 19 % of the resist at its lowest crack density and 31 % at its highest, so each
vein's width (the crack's width plus wicking) sets the share more than the number of cracks. Measure vein width and
spacing in photographs of dabu once the atlas has samples, and set both from them.
**Answer:** —

### T-025 · What measure would see dye running further along the threads than across them?

**Status:** open
**Parent:** C-024
**Opened:** 2026-11-22
**Question:** wicking along the warp and the weft spreads dye by the same variance in every direction, and only its far
edge differs; a 10-90 % width can't see that, and a 5 % reach was too noisy to use. Candidates: the reach of warp-top and
weft-top pixels separately, or the area dye covers past the edge per unit of edge. Decide before the next dyeing card.
**Answer:** —

### T-026 · Does a real shisha opening keep its grid's square, and by how much?

**Status:** open
**Parent:** C-025
**Opened:** 2026-11-22
**Question:** `mirror-inset` pulls a square grid 70 % of the way to a circle, which leaves the opening's order-4 harmonic
at about 0.9 px on a 24 px mirror. That the opening keeps the square is inferred from tutorials. Measure the opening's
harmonics in photographs of Sindhi, Kutch and Baloch mirror work once the atlas has samples, and set `pull` from them.
**Answer:** —

### T-027 · What share of mirrors on a worn piece catch the light, and how far apart are their glints?

**Status:** open
**Parent:** C-025
**Opened:** 2026-11-22
**Question:** with a tilt of up to 0.12 and the lamp where it is, 17 of 23 modelled mirrors glint strongly. Count
glinting mirrors and their glints' scatter in photographs of mirror work, and set `tilt`, `curve` and the lamp from
them (older blown-glass mirrors and machine-cut ones separately, if photographs allow).
**Answer:** —

### T-028 · How thick does glaze lie in real kashi's hollows, and how far does its cobalt spread?

**Status:** open
**Parent:** C-026
**Opened:** 2026-11-22
**Question:** `glaze-layer`'s levelling distance (6 px), tint, and spread (0.55 px per px of thickness) were set by eye.
In close photographs of Multani and Hala tiles, measure how much deeper the glaze's colour is in sgraffito grooves than
on the flat, and how soft the cobalt outlines are where the glaze is thick and thin; set the three dials from them.
**Answer:** —

### T-029 · Do parchin kari cutters turn each piece so the stone's bands run along it, or choose it for shading?

**Status:** open
**Parent:** C-027
**Opened:** 2026-11-22
**Question:** `inlay-cut` turns every piece so its bands run along its long axis, which is C-018's premise; the sources
read for C-027 say only that the joins are almost invisible. Look for a workshop account or a conservation study of
Agra or Mughal inlay that says how a piece's patch of stone is chosen (bands along the petal, shading from base to tip,
or colour alone), and check it in close photographs of the Taj Mahal's and Agra's inlay.
**Answer:** —

### T-030 · How thick is a jali against its openings, and how soft is its light on the floor?

**Status:** open
**Parent:** C-028
**Opened:** 2026-11-22
**Question:** `thick-screen`'s checks used stone half as thick as an opening is wide, a guess; no source read for C-028
gives a thickness. Museum catalogue entries (the Met's and the V&A's jali panels) list depth with height and width:
collect the proportions, and compare the narrowing and softening they predict with photographs of jali light at
Fatehpur Sikri and Ahmedabad.
**Answer:** half, from C-031: five jalis with a catalogue depth are 2.7 to 5.1 openings deep (median 3.55), about seven
times C-028's guess. Still open: whether a catalogue's depth is the pierced field's or the frame's, and how soft the
light is on the floor.

### T-031 · Can star fields that never repeat (cosines in 8, 10 or 12 directions) make screens that read as jali?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** A repeating jali can be at most six-fold as a whole; its eight-point stars are eight-fold only locally.
A sum of cosines in N directions is N-fold everywhere and never repeats exactly. Do such screens read as jali, or as
something no carver made? Lu and Steinhardt (2007) found near quasi-periodic girih in Isfahan; no jali is known to us
that does it.
**Answer:** —

### T-032 · Did carvers ever bend a lattice to fit its arch instead of cropping it, and does a conformal map read better?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** C-032 crops its lattice by the frame. An angle-preserving map would bend it into the arch, keeping every
star a star while the stars shrink toward the apex. Look for arched jalis whose pattern follows the arch, and compare
cropped and bent designs in a blind pick.
**Answer:** —

### T-033 · Can a mirrored growth rule fill an arch with a tree the way the Ahmedabad tree screens do?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** Tree-of-life screens need a second rule. Space colonisation (Runions and others 2007) grows branches
toward the empty space left in a frame; mirrored about the arch's axis, with C-031's measures for the tree family, does
it give screens that measure and read like them?
**Answer:** —

### T-034 · What holds the eye in a jali?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** Candidates: a pattern that can be read several ways at once (stars, then octagons, then crosses); a
balance of order and complexity (Birkhoff 1933); a second, smaller pattern seen only up close. Each could be measured
on C-031's samples and C-032's designs and set against which designs people pick. None is a judge until it predicts
picks.
**Answer:** —

### T-035 · Can a screen be designed backwards from the light it should cast?

**Status:** open
**Parent:** C-028
**Opened:** 2026-11-22
**Question:** A thick screen's light changes with the sun (C-028). Shadow Art (Mitra and Pauly 2009) shaped sculptures
whose shadows match given pictures from given directions. Could one screen cast one motif on the floor in the morning
and another in the evening, and does a carvable screen exist for useful pairs?
**Answer:** —

### T-036 · Would a screen designed for strength alone look like a jali?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** Topology optimisation (Bendsøe and Sigmund 2003) finds where a stone slab needs material to hold its own
weight at a target open share. Compare what it leaves open with real jalis on C-031's measures.
**Answer:** —

### T-037 · Does turning symmetry tell a jali from other pierced screens?

**Status:** open
**Parent:** C-031
**Opened:** 2026-11-22
**Question:** In C-031, 13 of 17 jalis turn by a quarter or a sixth and none of 4 controls by more than a half; the
card's percentile rule could not count it. Written before measuring, with at least ten controls, including the jali's
nearest cousins (mashrabiyya, qamariyya windows, Chinese lattice windows) photographed well enough to read: is the
share of screens turning by more than a half higher among jalis, and by how much?
**Answer:** —

### T-038 · Can a reader split white marble from a pale backdrop, and carving in shade from an opening?

**Status:** open
**Parent:** C-031
**Opened:** 2026-11-22
**Note (C-040):** tiled BiRefNet reads both screens by eye; what's missing is a reference mask that is neither method's
(a few crops traced by hand, or a photograph-like render with a known mask) to say which is right where they differ.
**Question:** Two of C-031's jalis were left out because brightness alone could not tell what is cut through: a marble
screen on grey, and a tree screen carved in deep relief. Colour, the photo's own shading, or a photo with light behind
the screen might; marble and tree screens are the families C-031 has fewest of. C-033 adds two more reasons: shading
across a carved bar breaks it up in the mask (bar width's spread read 0.1 to 1.0), and a measure in bar widths needs
the photo's bars and the design's to span similar pixels before the two compare.
**Answer:** —

### T-039 · Should the star reader count a single rosette at a screen's centre?

**Status:** open
**Parent:** C-031
**Opened:** 2026-11-22
**Question:** The reader counts a star only where it is found at two points, against noise. vam-O167205 has one large
rosette of 16 at its centre, found once and not counted, so the screen reads 3. Is a centred medallion a different
thing from a repeating star (a layout, not a pattern), and should C-032's grammar treat it as one?
**Answer:** —

### T-040 · How irregular are real jalis, measured?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** C-032's designs are exact, and the writer reads them as too symmetrical. On C-031's 17 photos, measure what
the carving got wrong: how much the openings of one kind vary in size, how much a bar varies in width along its length,
how far meeting points sit from a fitted lattice, the radius of an opening's corners against the bar, and how rough the
edges are; then draw the generator's `drift`, `jitter`, `hand`, `round` and `wear` from those numbers, not guesses.
**Answer:** C-033, in part: jitter 0.048 and drift 0.16 lattice steps (medians, upper bounds), now the defaults. Bar
width's spread is dominated by the photographs, roughness isn't comparable across resolutions, and the corner reader
doesn't calibrate on hexagons; those three wait on a photo reader that can see carved stone (T-038).

### T-041 · What is a jali's composition, beyond its pattern?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** The real screens are composed: a border band with its own small pattern, a moulded arch, spandrels,
rosettes at more than one size, a centred medallion (T-039). Describe and measure the composition on C-031's samples
(how wide the border, what fills it, how the field's pattern meets the frame) as the assembly layer of the grammar.
**Answer:** C-034: four layouts cover 15 of 19 (exactly the bar, so fragile); proportions in `pieces/jali/grammar.md`.
Drawing them is the next card.

### T-042 · Can the cut hit open share and bar over opening together?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** In C-032 the bar was set from a target bar over opening, and open share fell where it fell: 10 of 24 below
real jalis, all four on 3.12.12. With both as targets, which tilings and contact angles can reach real jalis' pairs of
values, and which never can?
**Answer:** —

### T-043 · What is a jali bar's section, and how does it take the light?

**Status:** open
**Parent:** C-032
**Opened:** 2026-11-22
**Question:** In the photographs a bar is a rounded or bevelled ribbon lit from one side, the openings deep shadow. A 2D
relief sketch made muddy domes. Read the section's shape from photos taken at an angle (C-028's inner walls), and
render it with real light, as geometry, rather than shading a flat mask.
**Answer:** —

### T-044 · How large is real jalis' jitter, once bars' evenness constrains it too?

**Status:** open
**Parent:** C-036
**Opened:** 2026-11-22
**Question:** C-033 read meeting points off a lattice by 0.048 of a step (an upper bound) and made it the default; C-036
found that jitter alone makes generated bars differ from one another by 0.17, against 0.067 in the V&A's Agra panels.
Fit jitter, drift and per-bar spread together to both readings (lattice error and between-bar spread), so that neither
overshoots.
**Answer:** —

### T-045 · What does the writer read as "generated"?

**Status:** open
**Parent:** C-036
**Opened:** 2026-11-22
**Question:** Over C-035 and C-036 the writer picked the generated jali in 12 of 36 rows, below chance, taking real
screens for generated ones, and said they could see "where we are periodically adding chaos". If the cue is a photo
mask's ragged edge, a pick with the real crops' edges smoothed like the designs' should bring the count back to chance
or above; if it isn't, the cue is in the pattern.
**Answer:** C-037: smoothed alike, the same rows scored 4 of 12 again; the edges weren't the cue. The writer still took
the real screen for the generated one in most rows (T-046).



### T-046 · How should realism be judged, once one judge's cue runs backwards?

**Status:** open
**Note (C-043):** a linear model on DINOv2 or SigLIP features is a second judge that tells them apart (45 to 46 of the
writer's 48 rows); it needs T-054 before its cue can be called the design's.
**Parent:** C-037
**Opened:** 2026-11-22
**Question:** Over C-035 to C-037 the writer picked the generated jali in 19 of 62 rows (about 1 in 600 by chance),
reliably taking real ones for generated. Candidates: other judges who haven't seen the samples (T-015); control rows
in the same pick (real beside real, generated beside generated) to show a judge's lean; asking "which is real?" in half
the rows; and a reading of the real screens' irregularity at the scale of several repeats, so the generator can carry it.
**Answer:** —

### T-047 · Can depth and normal models read a jali bar's section and the carving's depth from one museum photo?

**Status:** answered (C-038)
**Parent:** T-043
**Opened:** 2026-11-22
**Question:** Open models to try, first of six (a look at the field, 2026-11-22). Depth Anything V2 Small and DA3 Mono
Large (Apache-2.0), Marigold depth (Apache-2.0) and normals (OpenRAIL++), StableNormal (Apache-2.0): can they recover a
known bar section from a rendered relief, and what section do real jalis' bars have?
**Answer:** C-038, for Depth Anything V2 Small and Marigold normals: neither passed a rendered control (1 and 2 of 3;
the bevel read as flat). On the Met's photos Marigold's maps are detailed and nearest a rounded section; a control that
looks like a photograph (a slab rendered with real light) is needed before trusting it. DA3, Marigold depth and
StableNormal not tried.

### T-048 · Can SAM 2.1, SAM 3 or BiRefNet give clean masks where brightness can't?

**Status:** open
**Parent:** T-038
**Opened:** 2026-11-22
**Question:** Second of six. SAM 2.1 (Apache-2.0), SAM 3 (a custom Meta licence), BiRefNet (MIT, made for fine
structures): masks for the two jalis C-031 left out (white marble on grey, a tree in deep relief), checked by eye and on
C-031's synthetic screens; and whether bar width's spread (C-033) can then be read back.
**Answer:** C-039: SAM 2.1 with a box prompt doesn't find the screen (0 of 17). BiRefNet (ONNX) reads the marble and the
deep-relief screens brightness lost, but at 1024 px thickens fine bars (agreement 11 of 17); bars split (0.295, 0.717).
SAM 3 is gated and wasn't tried. 2026-11-23: the writer has asked Meta for access; once granted, SAM 3 runs on C-040's 17
screens against the same agreement test.

### T-049 · Can an intrinsic split take the shading out of a jali photo?

**Status:** open
**Parent:** T-038
**Opened:** 2026-11-22
**Question:** Third of six. Marigold's intrinsic model (albedo against shading, OpenRAIL++): does a mask from the albedo
keep bars whole where a mask from brightness breaks them, and does the albedo give the stone's colour for building?
**Answer:** C-041: no on both: the albedo gives the backdrop through the openings a colour of its own (agreement 9 of
17), and buff sandstone comes out as light as marble; it does tell red sandstone from buff.

### T-050 · Can an open image-to-3D model rebuild a jali, through-holes and depth, from one photo?

**Status:** open
**Parent:** T-047
**Opened:** 2026-11-22
**Question:** Fourth of six. TripoSR (MIT, runs here), TRELLIS.2 (MIT, likely needs an NVIDIA GPU or a hosted demo, which
means uploading the photo: asked first), Hunyuan3D-2 (a custom licence with territory limits). On public-domain photos:
does the model come back with openings cut through, at a measured depth, or does it fill them?
**Answer:** C-042, TripoSR: fills them (overlap at most 0.007) and builds a block 8 to 12 times a jali's depth. TRELLIS.2
and Hunyuan3D not tried (an NVIDIA GPU, or uploading photos to a hosted demo, which waits on the writer's yes). 2026-11-23: no
NVIDIA GPU is coming for a long time, so a hosted demo is the only route to either.

### T-051 · Can StarVector read a jali's mask back into lines a grammar could fit?

**Status:** parked (2026-11-23)
**Parent:** T-046
**Opened:** 2026-11-22
**Question:** Fifth of six. StarVector (1B, 8B; Apache-2.0), image to SVG: on generated masks whose lines are known and on
real ones, how close are the lines it returns to the pattern's, and could a tiling and contact angle be fitted to them?
**Answer:** — Parked: its model code (read: harmless) imports a `starvector` package whose pyproject pins torch 2.5.1,
transformers 4.49 and flash_attn 2.7.3 (NVIDIA only), none of which install on this machine's Python 3.13 stack. Trying
it needs a separate environment on Python 3.12 with flash attention patched out, or an NVIDIA machine; the writer's
call. 2026-11-23: no NVIDIA machine is coming, so the separate Python 3.12 environment is the only route.

### T-052 · Can image features tell generated jalis from real ones, and on what?

**Status:** open
**Parent:** T-046
**Opened:** 2026-11-22
**Question:** Sixth of six. DINOv2 or SigLIP features (Apache-2.0) with a small real-against-generated test on top: if it
can tell them apart, which crops does it find easiest, and does that match the writer's reversed picks?
**Answer:** C-043: yes, 0.926 (DINOv2) and 0.923 (SigLIP) grouped by screen; on the writer's 48 rows it rates the
generated one higher in 45 and 46, where the writer picked it in 16. Its cue may be the photograph rather than the design
(T-054).

### T-053 · Does BiRefNet, run in tiles at the photo's own resolution, read fine lattices as well as brightness does?

**Status:** open
**Parent:** C-039
**Opened:** 2026-11-22
**Question:** At 1024 px BiRefNet thickens fine bars, while it reads marble and deep relief that brightness can't. Run
over overlapping tiles at the photo's resolution, does it agree with brightness on the fine lattices too (so one mask
serves all 19 screens, and the two left out rejoin), and what do the Met screens' bars read then?
**Answer:** C-040: 11 of 17 again (fine lattices up, some clean panels down); by eye the tiled masks look as right as
brightness's on the fine lattices, but brightness is the only reference, so which is wrong where they differ is open
(T-038: a reference that is neither is needed). Bars about 0.85 on both.

### T-054 · Does a feature model still tell generated jalis from real ones once both have been through a camera?

**Status:** open
**Parent:** C-043
**Opened:** 2026-11-23
**Question:** C-043's models tell masks of the generator's designs from masks of photographed jalis at 0.92 to 0.93, but
the photographed ones carry the camera and the generated ones don't. Render generated designs as carved slabs in light
(the 3D step), photograph them as a museum would, read them with C-031's reader, and probe again: if the accuracy falls
to chance, the models were seeing the camera; if it stays, they see the design.
**Answer:** —

### T-055 · Does the field-magazine style on a plum night ground beat its white two-colour version?

**Status:** open
**Parent:** C-011
**Opened:** 2026-12-03
**Question:** On the post-quantum library map (`docs/field-notes.md`, 2026-12-03) the judge asked for a plum-black
ground in place of the style's white while the page was being built ("it made it look more relaxing!") and kept it:
page `#1a0f1f`, rose marks, dusty rose fills, lilac lines. The two were never compared blind. Build one page in both
palettes with everything else the same, and ask C-011's questions and whether the judge would read it at length. If the
plum page wins, the style file gets a night palette; if not, the request belonged to that page.
**Answer:** —

### T-056 · On a screen, does the style's "dense, never empty" mean filling the width rather than packing the spacing?

**Status:** open
**Parent:** C-011
**Opened:** 2026-12-03
**Question:** The style says no breathing room. On the post-quantum library map the judge asked twice for a wider page
with more spacing, after being told this pulls against the style. Either the density doesn't carry from print to a
long page read on a screen, or density means filling the width while lines and sections get room. Test them apart on
one page: the same width with tight and roomy spacing, then the same spacing at 1180px and at full width on a wide
screen. Close to T-006 (step-layout density).
**Answer:** —

### T-057 · Is the gap in weight between the style's display face and its body text a fault only on a dark ground?

**Status:** open
**Parent:** C-011
**Opened:** 2026-12-03
**Question:** C-011's winner pairs Impact with Century Schoolbook on white and drew no complaint about weight. The
post-quantum library map paired Impact, used down to small buttons, with Literata at 400 on plum, and drew "too think
then too light"; Oswald 600, IBM Plex Sans Condensed 600 and Literata at 440 fixed it. Set one page four ways (Impact
and the fixed type, each on white and on plum) and ask which reads evenly. If only the plum Impact page is called
uneven, the style's type section needs a note for dark grounds; if both Impact pages are, its advice to use the
heaviest condensed caps should change.
**Answer:** —

### T-058 · Does a look worked out from the page's own subject beat a house style carried over from another page?

**Status:** open
**Parent:** C-011
**Opened:** 2026-12-04
**Question:** The second security writeup copied the first one's plum field-magazine look, and the judge asked for "new
colored page, new theme + new kind of styling" (`docs/field-notes.md`, 2026-12-04). The baggage X-ray look that replaced
it was worked out from the subject (scanners see material, not meaning). Build one page both ways, the carried-over
look and the subject-derived one, with the same content, and ask C-011's questions. If the subject-derived one wins,
METHOD gains a step: pick each page's look from its subject. If not, the request was about seeing the same look twice.
**Answer:** —

### T-059 · Does a claim-check page built from the checking-a-quantitative-claim entry beat one built without it?

**Status:** open
**Parent:** C-007
**Opened:** 2026-12-06
**Question:** The entry (`docs/library/checking-a-quantitative-claim/`) was written from a web survey of fact-checkers,
data publishers, a benchmarking site and interactive explainers, outside a card. C-007 showed an entry can lose when an
unguided agent already does what it says. Give two fresh agents the same claim and the same data (the SubQ Savant
check's results are ready-made), one with the entry and one without, and ask C-011's questions blind. Count which of
the six rules each page meets. If the entry's page wins and the unguided page misses rules 2, 4 and 5, those rules
carry the entry. If the pages tie and both meet the rules, the entry restates what the agent already does.
**Answer:** —


### T-060 · Does an interactive claim-check page beat the findings-list page for a reader who decides?

**Status:** open
**Parent:** T-059
**Opened:** 2026-12-07
**Question:** The Autofit check's first draft followed the 12-06 lessons (a findings list one per line, a heading and
figure per finding, every term defined inline) and the judge called it "too much text and not interactive"
(`docs/field-notes.md`, 2026-12-07). The page that replaced it moves the same facts into steppers, a clickable
crosstable, a draggable explorer and tap-to-define terms. Both versions exist (the first in the artifact's history,
the second live), with the same facts. Show each to readers who must say whether "beats the baseline" holds, and time
them and count right answers. If the interactive one is faster with no loss of right answers, METHOD gains "for data
claims, build the interactives first". If readers miss facts that sit behind a click, the findings list stays, above
the interactives.
**Answer:** —

### T-061 · Does putting the mechanism in the header change what readers take away from a claim check?

**Status:** open
**Parent:** T-060
**Opened:** 2026-12-08
**Question:** The Bending Spoons page's first header showed the finding and the measurement (a chart with a draggable
baseline); the judge said it didn't put up front why the cost fell. A before-and-after diagram of the cause now sits
between the lead and the chart (`docs/field-notes.md`, 2026-12-08). Both versions exist in the artifact's history. Ask
readers, after one minute on each, why the cost fell and whether "spend is down 90%" holds. If the diagram version
gets more right answers to the first without losing the second, the claim-check entry gains "for a claim about a
change, show the mechanism in the first screen". If readers then accept the headline more often, the diagram is
lending the claim credit, and it needs its measurement caveat drawn into it, as this page's pencil notes are.
**Answer:** —

### T-062 · How does each of the library's looks move, worked out from the process that made it?

**Status:** active (C-045)
**Parent:** C-044
**Opened:** 2026-12-09
**Question:** Video needs a time layer the library doesn't have. METHOD step 2c derives a look from its process; the same
steps should give its motion: a red pencil writes at hand speed, a split-flap board flips through the letters before it
lands, an oscilloscope trace fades like phosphor, hand-inked drawing boils on twos. Go through the art styles, the
treatments (whose seeded noise could change every second frame, so grain moves like drawn animation instead of sitting
still or flickering) and the field notes' page lessons, and write for each what it becomes in motion. Then make one
video from it and blind-pick it against C-044's unguided videos. If it wins, the motion layer joins METHOD as a third
layer; if not, the card says which part read as wrong.
**Evidence so far (2026-12-09):** the GPU-vs-CPU page (open-concept-lab `hpc/metal-gpu-bench`, live at
/demos/metal-gpu-bench/), whose hero is the gravity workload itself running on the reader's GPU (32,768 bodies, a new
seeded encounter each visit, steps per second shown, a button to run the same on one CPU core), is the one readers
praised for its creativity (the author's report; not blind-tested). There the motion is the computation being explained.
Its `cinema/render.mjs` already films a WebGPU page frame by frame (window.__frame(i), headless Chrome on Metal, ffmpeg),
with a 1080×1350 option for feeds: the render layer for this thread.
**Answer (partial, 2026-12-09):** working papers, in C-045: the motion from the auditor's process read as less
AI-made than the default in a blind pick, and lost "which would you rather watch" on smoothness. Then the judge chose
the direction without another blind test (2026-12-09): smooth minimum-jerk moves, and the treatments on the pictures
(`video/lib/ink.js`, example in `video/examples/bending-spoons/`). The other looks (split-flap, oscilloscope, chess
board, X-ray) are still to do.

### T-063 · Can alla-prima draw sharp contours and leave sketch lines on top, where the painting is muddy now?

**Status:** answered
**Parent:** C-047
**Opened:** 2026-12-12
**Question:** C-047's judge found the face and the figure's outline "still muddy, as contrast to some sharp contours
and sketching in Disco Elysium". The drawing is laid first and painted over (`engine/styles/alla-prima.js` step 2). A
painter can restate the drawing at the end with a small brush in dark paint, so some contours are hard and some lines
of the drawing stay visible across the painted parts. Measure: the detail score (`runs/c046/detail.py`) and a blind
pick against C-047's defaults. Needs a source on restating the drawing before it goes in the process page.
**Answer (partial, C-048):** contours traced along the strongest edges and drawn with a round brush lost a blind pick
to C-047's defaults on 3 of 3, together with T-064's colour; the judge gave no lines, so which of the two cost it is
not known. The pass is the `lines` dial, default 0.
**Answer (C-049 to C-051):** lines on top don't give this look. Dark accents as brush strokes in the creases and on the
shadow side of edges (C-049) put the features where the photo has them but read as "dark pencil lines" (C-050); the
face became legible only when the darks were painted as shapes, by grouping the values into four families (C-051,
picked 4 of 4). `lines` stays as a dial at 0. Closed.

### T-064 · Should the loose colour go into the painting too, not only its edge?

**Status:** open
**Parent:** C-047
**Opened:** 2026-12-12
**Question:** C-047's judge said the colour strokes are "a bit shy and only staying at the edges". Strokes of pushed
colour across the painted area (broken colour in the planes, not only in the margin) would answer it; the risk is
that the style moves toward Van Gogh, which the same judge already saw in the launch pad ("now we are kind of entering
the vincent van gogh kind of art"). Ask whether that was praise or a warning before building. Saif, 2026-12-12: it was praise.
**Answer (partial, C-048):** strokes of pushed colour at the seen value, inside the planes, nearly doubled the local
colour variety and lost the blind pick together with T-063's lines; the pass is the `broken` dial, default 0.

### T-065 · Can alla-prima's centre of interest reach everything that matters in a picture, not only its densest detail?

**Status:** answered
**Parent:** C-054
**Opened:** 2026-12-12
**Question:** In the portrait the finish falls off before the model rocket in the man's hand, and Saif's line on both
versions was "both are cutting off the airplane model in hand". The centre of interest is the middle of the picture's
detail drawn halfway to the frame's centre, one point with a round falloff. A painter carries the painting to every
object that matters. A finish field built from several centres (the strongest detail clusters, or a saliency or
subject model such as the engine's u2netp) would reach the rocket; check that the edge stays ragged and that the blind
pick holds.
**Answer (C-056):** several centres were needed but not enough: the rocket also needed the value families to keep
shapes that stand out, and each stroke mixed from its own shape. With all three it comes back whole and was picked on
the portrait. Closed.

### T-066 · Should the unfinished edge on a dark picture show the toned ground, or a ground that suits the picture?

**Status:** answered
**Parent:** C-054
**Opened:** 2026-12-12
**Question:** On the earthrise, the burnt-sienna ground showing through the black sky reads as "too many brown
splotches around the earth". The ground is one fixed colour whatever the picture. A painter tones the canvas for the
picture (Rembrandt's brownish grounds, Poussin's reddish [ng-glossary "Ground"]); a dark picture might take a dark or
cool ground, or be carried further so less of the ground shows. Compare the ground chosen from the picture's darks
against the fixed one, blind, on the earthrise and the night picture.
**Answer (C-057):** a ground toned dark for dark pictures, with a thin lay-in of local colour, lost on all four pictures
to C-056's sienna ground, the dark ones included; next to C-056 the brown is not the fault. Both are dials, off. Closed.

### T-067 · Can a generator draw from what a part says, not only from how big it is?

**Status:** open
**Parent:** C-058
**Opened:** 2026-12-21
**Question:** The generators lay out weights only, so two documents whose sections have similar lengths come out alike
whatever they are about, and nothing in a picture says what its document is about. A part could also carry a kind (a
term list, a direction in an embedding) that picks its mark or motif. Would that make a set more legible to a reader
who knows the documents, or only more literal? C-030's lesson stands: whatever the mark is has to be large.
**Answer:** —

### T-068 · Why do rosette and phyllotaxis keep notes apart by barely more than a second cutting does?

**Status:** open
**Parent:** C-058
**Opened:** 2026-12-21
**Question:** On the 57 notes through parchin-kari, the treemap's closest pair of notes is about ten times further apart
than one note cut twice; rosette's and phyllotaxis's closest pairs are only a little further than that (C-058). Both
draw one radial figure whose outline barely changes with the weights, so most of a picture is the same from note to
note. Would taking the figure's rotation, count or proportion from the parts, not only the colours, open the gap, or is
a single centred figure the limit?
**Answer (partial, C-059):** not the limit: curved centred figures whose whole shape moves with the parts (agate,
swirl, spirograph, harmonograph) keep notes 3.9 to 6.5 times further apart than one note cut twice. Rosette and
phyllotaxis themselves are unchanged, so the question stays open for them.

### T-069 · Would people use a matching profile picture and banner drawn from their own data?

**Status:** open
**Parent:** C-059
**Opened:** 2026-12-21
**Question:** Saif: "what kind of art styles combined with profile pictures and backgrounds do you think would go viral on
social media?" What has spread before was either the person transformed (Lensa's avatars in December 2022, the
Ghibli-style portraits of March 2025) or the person's data made into a picture they post as evidence about themselves
(Spotify Wrapped, GitHub Skyline). The generators already make both classes from data. A kit, one profile picture and
one banner in one craft and palette, drawn from a person's public data (GitHub languages and commit year, say), is the
smallest version. The cheap test is behaviour, not opinion: make kits for ten people and count how many set the picture
as their profile within a week. None is a real answer too.
**Answer:** — (being tested in C-060)

### T-070 · Does the survey generator's thin margin come from its low value contrast?

**Status:** open
**Parent:** T-068
**Opened:** 2026-12-25
**Question:** `survey`'s whole terrain moves with the parts, the thing T-068's partial answer found keeps centred figures
apart, yet on the 57 notes through parchin-kari its closest pair is only 1.4 times further apart than one note cut twice
(`runs/c059/measure-survey.json`). Its bands lift from the dark value only toward the mid, on purpose, for a calm
blueprint look. Would lifting the top bands to the light value open the gap, and would it still read as calm?
**Answer:** —

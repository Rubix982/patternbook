---
look: an auditor's working papers, on a dark ground
first_used: Bending Spoons AI cost check page, 2026-12-08 (open-concept-lab ai/bending-spoons-check; docs/field-notes.md)
for: checking a figure against the document it came from
motion_from: T-062
tested_in: [C-045]
---

# Working papers, in motion

**The look, as the page has it.** An auditor's working paper ticks every figure against its source, keeps the key to
the marks on the same sheet, and writes the auditor's own working in a different pencil from the client's figures. So:
dark ruled paper, the source's figures in cream ink, our working in red pencil, tick marks as verdicts.

| Role | Colour | Type |
|---|---|---|
| ground, ruled every 34 px | `#1c1d21`, rules `#25272d` | — |
| a sheet laid on the ground | `#222429`, edge `#33363d` | — |
| the source's own words and figures (printed) | cream ink `#ece4d6`, quieter `#b9b0a1` | Spectral 600 for headings, Public Sans 400–500 for the rest |
| our working: sums, rings, arrows, notes | red pencil `#ff7a7a` (notes `#ff8f8f`) | Caveat 500–600 |
| a second series in the source (on the page: pull requests) | blue pencil `#8fb0ff` | Public Sans |
| tick marks (✓ agreed, ≈ narrower, ⊘ not in the source, Ⓔ an estimate) | teal `#4fd1c5` | Caveat 600 |

Fonts are in `video/fonts/` (run `sh video/fonts/fetch.sh` once); load them with `@font-face` from a path that resolves
from your page, so the render needs no network.

Caveat is small for its size: its lowercase is 0.40 of the type size, against Public Sans's 0.52 (x-heights from the
fonts' own OS/2 tables). Set pencil notes at 62 px or more, so their lowercase matches a 48 px Public Sans sentence;
`make.mjs` checks pixels only, so it would pass a 48 px Caveat note that reads smaller.

## How it moves, worked out from the process (METHOD step 2c, applied to time)

**1. The process.** A client hands over a printed schedule. The auditor puts it on the desk, reads each figure against
the source document, and works on the sheet in pencil: a tick beside a figure that agrees, a ring round one that is
queried, the auditor's own figures written in the margin, a column added up and its total double-underlined. Sums are
done on an adding machine, whose paper tape is stapled to the sheet. The first sheet a reviewer sees, the lead sheet,
already carries the conclusion; the sheets under it show the work.

**2. Its constraints: what the process can't do.**
- Printed figures don't appear or move. They are on the paper before the work starts, so the source's text is there,
  whole, from the moment its sheet is on screen. Nothing printed fades in, rises, or types on.
- A pencil makes one mark at a time and travels from one mark to the next. Two marks never appear at once, and a mark
  is drawn along its length, never faded in.
- An adding machine prints a whole line per pull, never part of one, and the tape moves up in one jerk per line.
- Paper doesn't glow. No gradients and no light on the ground.
- A new sheet goes on top of the old one, or the eye moves down the same long sheet. Sheets don't dissolve into each
  other.

**3. Its imperfections: what it always gets slightly wrong.**
- A hand's line wobbles a little and changes weight along its length; a tick overshoots its end.
- Written figures sit a little off the ruled line and vary in size.
- The hand pauses between marks while the eye goes back to the source, and the pauses are uneven.
- A sheet laid by hand is never square to the desk, and it stops by friction, quickly, without bouncing.
- Each line on the tape sits a pixel or two off the one above.

**4. Numbers, with seeded noise** (`video/lib/timeline.js`: `pen`, `penTime`, `typedCount`, `steps`, `seeded`).
These are first guesses to be checked against footage of real hands; each is a dial.

| What | Value |
|---|---|
| writing a note or figure in pencil | about 9 characters a second (`typedCount` at cps 9; a practised hand on short figures) |
| a tick | one stroke in 0.18 s |
| a ring round a figure | one stroke in 0.5 s, starting and ending at about two o'clock, overshooting by 10–20° |
| drawing a line or arrow of our working | `pen` at 700 px/s |
| a pause between marks | 0.25–0.7 s, seeded |
| line wobble | 1–2 px across the line, changing slowly along it |
| a new sheet | slides in from the right over 0.8 s on a minimum-jerk path (`Ink.minJerk`), turned 0.3–0.8° off square; was 0.35 s and a friction stop until C-045 |
| moving down a long sheet | 0.9 s, minimum-jerk, the whole frame moving together |
| the tape | one printed line every 0.35 s; each line feed a 70 ms jump of one line |

**5. The dials a person would turn.** Hand speed, pause range, wobble, sheet angle. Leave the rest fixed.

## The treatments that go with it (`video/lib/ink.js`)

| What | Process |
|---|---|
| the source's charts and their rules | `press`, inked once before the sheet is seen |
| the source's words and figures | `Ink.textureText(sheet, { process: "press" })` |
| our working: rings, sums, the weekly line | `pencil`, red; ticks in teal |
| our written notes | `Ink.textStyle({ process: "pencil" })`, after `Ink.room(el)` |
| each sheet | `Ink.paper()`, its own seed |

The pencil strokes are 6 px (ticks 6.5) so the tooth can break them up and they still read at phone size.

## What this replaces in the unguided default (METHOD.md, the video default checklist)

| Default | Here |
|---|---|
| text fades in while rising, cubic easing | printed text is simply there; pencil text is written in letter by letter |
| no cuts, nothing large moves | a new sheet slides in whole, or the frame moves down the sheet: large motion, on purpose |
| uppercase letter-spaced label on every scene | the sheet's own heading in Spectral, as a working paper has: what it is, its reference ("B-1"), the period |
| a soft glow on the ground | ruled paper, no light |
| an amber accent | red pencil for our working, teal ticks, blue pencil for the second series |

The ground is close to the default's (dark, slightly blue) and the cream ink is close to its warm off-white text, so
this look scores 2 of 6 on the default checklist by its colours alone. The motion, the type and the accent are where
it differs.

## Tested (C-045, 2026-12-09)

Blind, at phone size, against C-044's unguided video of the same finding: this look read as **less AI-made**, and the
unguided video was the one the judge would **rather watch** ("1 looks less AI made ... but it is less smoother than
2"; "2 honestly, looks more cleaner"). Its default score was 2/6 against 6/6.

After C-045 the judge chose a direction without another blind test: the smoother moves below are now the look's
(see "How it moves"), and the treatments are on its pictures. `video/examples/bending-spoons/` is the reference.

Candidate pacing rules, as they were written after C-045:
- **Smoother moves.** A new sheet slides in over about 0.8 s, easing at both ends, instead of arriving in 0.35 s and
  stopping. The marks stay as they are.
- **No long holds.** Something is written, ticked or ringed at least every 4–5 s (the default changes something every
  4.3 s; this video held up to 9.3 s).

## The kit, and three ways of telling (2026-12-09)

`working-papers.css` and `working-papers.js` hold the look and its motion for any scene page (see `video/README.md`).
Three tellings of the Bending Spoons finding use them: a reading strip slid across the two charts
(`video/examples/bending-spoons-strip/`), a loupe over page 4 redrawn as a printed page (`-loupe/`), and an
adding-machine tape (`-tape/`). The judge liked the strip first, then the loupe.


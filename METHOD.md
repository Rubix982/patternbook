# Method

How an entry gets made and tested. This is the process C-001 and C-002 actually
followed, written so someone else can repeat it without asking.

## 1. Pick a problem, then sources

Start from a problem a page has to solve ("someone follows steps with their hands
busy"), not from a source you admire. Then find human-made work that solved it under
real pressure — manuals, reference books, timetables, signage, field guides. Prefer
sources made for people who couldn't ask the author a question.

Get the **primary** document (the official PDF, the printed page), not a blog post
about it. Keep local copies in `sources/<family>/` (git-ignored: they're not ours to
redistribute) and put every URL in the entry's `source_docs`.

Look at several documents from the same source, **and make them cover different
products or tasks**, not three versions of one thing. C-003 found that three BILLY
bookcase manuals agreed on facts that half-failed on a chair, a chest of drawers and a
lamp. Sort what you find into:

- **constant**: present in every document;
- **conditional**: present only when the task has a specific problem. Name the
  condition. Most of a good source's devices turn out to be this kind;
- **varies**: differs without a clear reason.

Rules come from constant facts and from conditional ones, stated with their condition.

## 2. Observe and measure

Go page by page. Write down what's there before deciding why.

- Fonts, page size, colours: `tools/measure-pdf.sh <pdf> <page>`. Sample a page that
  has the shading or colour you're describing, not a blank one.
- For a website source: screenshot it and sample the colours, then inspect the CSS for
  fonts. Record the date, since sites change.
- Count things: steps per page, words per step, how often a device repeats.
- Note where the source breaks its own pattern (IKEA uses dense text only for safety
  warnings). These go in section 5 of the entry.

## 2b. Check what the agent already does

Before writing rules, give one fresh agent a brief for the problem with **no guidance**, and
list which of your candidate rules its page already follows. An entry should carry what the
agent *doesn't* already do. C-002 found the agent reached 2 of 6 IKEA rules on its own, so
that entry had a lot to add. C-007 found it already followed 5 of 6 troubleshooting rules,
and the entry's extra parts (copied from print) made the page worse.

## 2c. Derive the look from the process that made it

Learned from Lumenary's theory pages (lumenary-studio.vercel.app/theory, Mursal Furqan
Kumbhar). Don't describe a look ("grainy, two-colour, slightly off"); work out **why** it
looks that way, then turn each cause into a number. Five steps:

1. **The process.** What physically made it? Two-colour letterpress on cheap paper; a
   stencil duplicator; resist paste on cotton; a brush loaded with ink.
2. **Its constraints.** What could that process *not* do? A press can only ink or leave
   paper bare, so it can't make grey. A risograph prints one ink per pass. A spot-colour
   job has exactly two inks.
3. **Its imperfections.** What does it always get slightly wrong? Plates don't line up
   (misregistration); ink spreads into paper (dot gain); inking is uneven (speckle, grain);
   a brush stroke thins at its ends. **The human touch lives here**, and it's what C-010's
   judge missed ("no streaks, no flares").
4. **Equations with seeded noise.** Each constraint and imperfection becomes a formula,
   and every random choice comes from a seeded generator, so the same settings always give
   the same result.
5. **Dials.** Expose only the quantities a person would actually vary: how far off the
   plates are, how much ink spreads, how coarse the grain is.

Use it for both layers. For an art-style file, steps 1–3 say what the page should get wrong
*on purpose*. For a treatment, all five steps become code (see `treatments/`).

## 3. Write the entry

Copy `docs/library/_template.md` to `docs/library/<problem>/<source>.md`. The template says what
each section needs. Things to check before calling it done:

- Every fact in section 2 says how it was measured.
- Every reason in section 3 names the reader's need it serves.
- Exactly 6 rules in section 4, each checkable yes/no on a finished page, and none
  of them needs the source's brand (logo, mascot, typeface, artwork).

## 4. Test it with a blind pick

An entry isn't trusted until it beats something in a blind pick. Open a card in
`CARD.md` first, with the branches written before anything runs.

1. **Write a brief for a different task** than the source covers (C-001: the source was
   a bookcase, the brief was a bike chain). That tests whether the entry transfers,
   not whether the agent can redo the source.
2. **Fix the arms.** Each arm gets the same brief. One arm gets the entry. The
   comparison arm is what the card is testing against: no guidance (C-001), or a
   reference the agent writes for itself (C-002). Save every prompt verbatim in
   `runs/<card>/prompts/` before running.
3. **Run each arm as a fresh agent** that can't read the rest of the repo. Record time
   taken and file size.
4. **Blind the pages:** `tools/blind.sh runs/<card> <page-x> <page-y>`. The judge
   answers the card's questions before anyone opens `.blind-key`.
5. **Score what you can count:** rules applied (0–6), words outside drawings
   (`python3 -I tools/words.py <pages>`), the default checklist below
   (`python3 -I tools/css-profile.py <pages>` plus a look), and anything else the card
   named.
6. **Write the result in the card,** including the judge's own words and anything the
   run showed was wrong with the card's measures. Update the entry's `tested_in` and
   `best_example`.

## Two layers (2026-11-16)

A page is built in two layers, and each fixes different tells:

1. **Guides (bottom):** the problem entries and art-style files in `docs/library/`. They set
   structure, layout, palette, type and voice. Four of the five judge's tells below live
   here: empty space, a missing header, enthusiastic copy, too much text. No filter fixes these.
2. **Treatments (top):** procedures applied to the page's photos and drawings (ink,
   halftone, grain, engraving), in the spirit of Lumenary (lumenary-studio.vercel.app).
   The fifth tell lives here: "polygon-ish, no streaks, no flares".

Get the bottom layer right first. A style file should name the treatment and settings that
match it, so the filter doesn't fight the palette. Treatments get blind-tested too: the same
filter over everything becomes its own recognisable look.

## Pieces (2026-11-22)

A piece is one made thing that recurs across buildings or objects (a jali, a jharokha). Its variations are learned
from measured real examples, and a generator makes new ones inside them. The six steps (samples, measures, how it was
made by step 2c, grammar, generator, creatives sheet) and the mathematics a generator can draw on are in
`pieces/README.md`.

## The judge's checklist (from Saif's notes, C-010, 2026-10-31)

What the human judge named as reading AI-made, across six judged pages. **No palette trait
was named.** Use this to predict "less AI-made"; use the default checklist below only to
tell whether a page fell back to the agent's own house style.

| # | Tell | Named on | Saif's words |
|---|---|---|---|
| 1 | Too-clean, empty white space; cold, sterile finish | 2 pages (both human-style pages) | "neat and clean… unremarkable cold finish… very unhuman"; "Empty spaces" |
| 2 | Missing or weak header; the page starts without orienting you | 1 | "the header section is almost non existent… assuming you know what you are looking for" |
| 3 | Enthusiastic, uncanny copy voice | 1 | "very enthusiastic, very unnatural and uncanny" |
| 4 | Perfect geometric vector drawings, no texture or marks | 1 | "polygon-ish, no streaks, no flares, none of that human-touch" |
| 5 | Too much text | 1 | "Too much text!" |

One judge, six pages. Items named once are candidates, not established.

## The default checklist (measured in C-005, 2026-10-31)

This measures **the agent's house style**, not "looks AI-made". In C-007 and C-009 it didn't
predict the judge's call, and in C-010 the judge named none of its traits.

What this agent builds when given no style, across 7 pages on 6 subjects. A page that
scores high here has drifted back to the default, whatever its subject.

| # | Trait | Seen in | Check |
|---|---|---|---|
| 1 | Warm off-white background, not white | 7/7 | body bg in `#f3efe6`–`#f7f1e6` / `#f5f4ef` range (light, slightly orange/yellow) |
| 2 | Warm near-black text, not black | 7/7 | body text around `#1d1b17`–`#3b2a20` |
| 3 | Terracotta / orange accent | 7/7 | an accent at hue 15–45°, typically `#b4622d`–`#c8471a` |
| 4 | Uppercase letter-spaced eyebrow label above headings | 6/7 | `text-transform: uppercase` + `letter-spacing` on a small label |
| 5 | Pill-shaped chips or badges | 5/7 | `border-radius` ≥ 99px on small elements |

Score 0–5. Traits 2 and 3 can fire falsely: IKEA's ink `#231F20` sits inside trait 2's
range, and a status light that really is amber trips trait 3 (both happened in C-008).
Check by eye before counting them. Re-measure when the model changes; this list went stale once already (C-001's
Inter / purple / gradient list scored 0 on every page).

## The video default checklist (measured in C-044, 2026-12-09)

What this agent makes when asked for a short explainer video with no style, across 3 videos on 3 subjects. Like the
page checklist, it measures the house style, not "looks AI-made"; nothing has been judged yet. Measure with
`.venv/bin/python -I tools/video-profile.py <video.mp4> --out <dir>` (cuts, scenes, motion, holds, colours, a contact
sheet), then read the source for fonts and easing.

| # | Trait | Seen in | Check |
|---|---|---|---|
| 1 | Near-black blue-green ground with a soft gradient or glow | 3/3 | ground around `#0b131c`–`#112030`, radial glow near the top left |
| 2 | Warm off-white text | 3/3 | text around `#ece5d8`–`#ece7dc` (C-005's ground colour, moved to the text) |
| 3 | Amber or orange accent | 3/3 | hue 25–40°, around `#e8b45a`–`#f0bb62` |
| 4 | Uppercase letter-spaced label at the top of every scene | 3/3 | `text-transform: uppercase` + `letter-spacing` |
| 5 | Text that fades in while rising a few pixels, cubic easing | 3/3 | `translateY` of 18–26 px with `1 - (1 - x)^3` or cubic in-out |
| 6 | No cuts and nothing sliding | 3/3 | profile: 0 cuts; large-motion share 0%; sliding under 0.5% of frames (C-045); still 72–84% of frames |

Score 0–6. Trait 3 fires falsely when the subject's own colour is amber; check by eye. `node video/make.mjs` scores it
for every video it makes (the C-044 videos score 6/6), with the other checks in `video/README.md`.

## Known weaknesses of this method

- One run per arm. Agents vary between runs, and one win could be luck.
- The judge has so far been the person who commissioned the entry.
- Agents that get an entry tend to spend more time and write more code (C-001: ~9×),
  and the method can't yet separate that from the entry's content.
- The default checklist measures palette and a few shapes. In C-007 the page Saif called
  AI-looking scored 2/5, so a low score doesn't mean the page has escaped the AI look.
- The "AI default" moves. A checklist of AI tells goes stale (C-001's did), so it's
  rebuilt from no-guidance runs (C-005) and should be re-measured when the model changes.

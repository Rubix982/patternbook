# Field notes

What happened when the library was used on a real page outside a card: what the judge asked to change while the page
was being built, what changed in reply, and faults that only showed up in the build. None of it is a blind pick, so a
note doesn't change a rule by itself. The questions a note raises go into `threads.md`, and the style or entry it
concerns points back here.

Newest first.

---

## 2026-12-08 · A working-paper page, and a header that said what fell but not why

**The page.** "Bending Spoons AI cost check": the figure going around, "AI coding spend is down 90%", checked
against Bending Spoons' Q3 2026 results release, where it comes from (source
`~/code/bending-spoons-check/page`, built by `page/build.py`). It started from the 12-07 lessons: interactives first,
a claims board, terms as tap-to-define popovers, method behind `<details>`.

### 1. The look

Three previews on one sample page: a utility bill's meter readings, an auditor's working papers, a Milan metro
interchange. The judge picked B: "B looks really cool!". The process: an auditor's working paper ticks every figure
against its source, keeps the key to the marks on the same sheet, and writes the auditor's own working in a different
pencil from the client's figures. So the page has dark ruled paper, tick marks as the verdicts (✓ agreed, ≈ narrower,
⊘ not in the source, Ⓔ an estimate), the release's line in cream ink, and our working (the multiplied line, the
baseline, the rings round compared points) in red pencil, with Caveat for pencil notes.

The colour script moved one colour. Green ticks next to red marks measured 13.0 apart under deuteranopia (ΔE in
CIELAB after simulation). Teal `#4fd1c5` measured 38.1 against the red, with contrast 9.0 on the ground.

### 2. The header said what fell, and not why

The first draft's header had the finding as its title, a lead, and the post's chart with a baseline the reader drags,
stepping to the chart the post left out and then to the two multiplied. The judge: "the page does not put it upfront
in the hero header why the company has been able to reduce their costs". The release does say why, in its harness
paragraph and in the two labels under its chart. The page had them, but lower down and in the story section.

What fixed it: a before-and-after diagram between the lead and the chart. Each side is a small flow in boxes (a coding
task, then the model it goes to, then how that is paid for), headed by the release's own chart label and footed by a
pencil note saying what the chart measures on that side. Tapping a side lights up its weeks on the chart. The cause
and the change of measurement sit in the same picture, so the header shows both why it fell and why the January
comparison is shaky.

The 12-07 interactive rules say what the reader can do; none of them said the first screen must answer "why". For a
claim about a change, the mechanism goes in the header with the measurement.

### 3. Faults that only showed in the build

- **Dragging selected the chart's text.** Pointer drags on the SVG selected its labels, which showed as blue boxes
  behind them in the screenshot. `user-select:none` on the chart's SVG fixed it.
- **Labels too long for narrower plots.** At 1400 px the release's two long axis labels ran into each other. Below an
  860 px plot they now switch to shorter forms, and to two words each on a phone.
- **Pencil notes on top of lines.** "last estimate", "week 1 at 1.00" and "90% below the peak" each sat on a line; each
  now goes to the clear side of the curve, worked out from the data.
- **A caption that was false.** "Pull requests swing by up to a third from one week to the next" was written before it
  was checked: week 27 to 28 is +79%. The caption now gives a computed figure.
- **A date outside the chart.** "Bought Airtable and Miro during these weeks": Miro closed in week 44, after the chart
  ends. The week of each date is now computed from the date.
- **A paraphrase inside quote marks.** A script that checks every quote against its source found it. Text printed in
  the chart image has no text layer, so those quotes were checked by eye at full size.
- **The census script found nothing.** It looks for Markdown marks, and rendered HTML has none. The hand count found
  15 terms used before they were explained, and all 15 were fixed.

### 4. The claim, not the post

The first version checked one post sentence by sentence: its text in the story section with the claims underlined,
its author, and what the author's company sells. The judge asked for it not to mention the post, "just that some analysis was
done". The page now opens with the figure going around and its source; the claims board lists the circulating claims
in plain words rather than as quotes, and the section on who wrote the post is gone. The analysis lost nothing: every
number came from the release.

Questions raised: T-061, whether putting the mechanism in the header changes what readers take away.

---

## 2026-12-07 · A chess wall-board page, and three requests: interactive, a story first, render the source

**The page.** "Autofit check": the claims of a launch post for Autofit, a Claude Code plug-in that runs an agent on
the TabPFN-4 table model, checked against the plug-in's code, Kaggle's own records and a test on three finished
Kaggle competitions (source `~/code/autofit-check/page`, built by `page/build.py`). It started from the 12-06 lessons:
a findings list, one heading and figure per finding, every term defined where it first appears.

### 1. The look

Three previews on one sample page: a punched-card tabulator, a chess tournament wall board, a photo-finish camera. The
one-sentence description from 12-06 ("one sample page, three looks stacked, pick one") worked: the judge answered "B".
The process: a demonstration board in a playing hall shows a game with pieces moved by hand, and the crosstable on the
wall fills in each result. So results are pieces that move along a board (ours gold, the vendor's blue, hollow before
and filled after), the 13 competitions are a crosstable, and the ground is a board's alternating green squares.

### 2. The first draft met the 12-06 rules and was "too much text"

The legibility census on the first draft found 28 terms used before they were explained; the fix brought it to 0.
Then the judge wrote: "too much text and not interactive ... a data machine learning approach problems should be
around interactive diagrams and visuals rather than a bunch of text -- showing over talking about it".

So 12-06's "more words, simply" has a limit: past a point the definitions and the findings list turned into a wall of
prose, around 285 lines of it. What replaced it, keeping every fact:

- a **stepper** in the first screen that moves the pieces along the three leaderboards: plain, then plus the note's
  trick, then the vendor's result, with one sentence of caption per step;
- a **claims board** of the post's quotes, each with a verdict chip and a link, instead of the findings list;
- a **crosstable whose rows open their source**: click a competition and the note the agent was given appears beside
  it, with the line its label rests on highlighted;
- an **explorer on real model output**: seven grade boundaries the reader drags over a histogram of held-out
  predictions, with the score and a grade-mix chart live, and two presets (rounding, the vendor's cut points);
- a **slider for a trade-off** (how coarsely to match dates: more matches against less agreement), and a **stepper for
  a mechanism** (folds, then the blend chosen on them, then a test set);
- **terms as tap-to-define popovers**, so legibility costs no paragraph; method, chronology and sources behind
  `<details>`, limits still visible.

### 3. "Someone may not know what these things are"

After the interactive version: "someone may not absolutely know what Prudential, Autofit actually is ... an
introduction, screenshot, mentions of its features, etc would help a lot". The page had defined terms, not things. A
story section now comes after the stepper: what the model does (a schematic), what the plug-in looks like (its own
screenshot, with a seven-stop tour that outlines one region at a time and, on a phone, shows it magnified), the
evidence as the vendor published it, and the competition's own record (Kaggle's question, dates, prize, teams, what
one row holds, how the target is spread).

### 4. Faults that only showed in the build

- **A full stop on its own line.** Terms were `<button>`s inside a sentence; Chrome lays a button out as an atomic
  inline box even with `all:unset`, so the full stop after one wrapped alone. Spans with `role="button"` and
  `tabindex="0"` fixed it.
- **A move replayed on every resize.** The stepper's pieces animate by CSS transitions on persistent SVG groups; a
  redraw on resize made new elements, so each redraw replayed the move. A redraw now sets positions with transitions
  off.
- **Source text shown raw.** Each competition's note is Markdown, and the panel showed it in a `<pre>`, asterisks and
  all. The judge asked "this should render as Markdown, no?". It is escaped, then its bullets, bold and code spans
  become HTML.
- **A vendor's image on a public page.** The plug-in's screenshot is Apache 2.0 and ships with credit; the vendor's
  chart is theirs, so public copies leave it out and the page swaps in a link when the file is missing.

Questions raised: T-060, whether the interactive version beats the 12-06 findings-list version for a reader deciding
whether the claim holds.

---

## 2026-12-06 · First use of the checking-a-quantitative-claim entry, on an oscilloscope page

**The page.** "SubQ Savant check": seven claims from a model vendor's launch post, checked against public prices,
public model shapes, the vendor's own charts, and a paid test of 40 requests (source `~/code/subq-savant-check/page`,
built by `page/build.py` from the results). The entry (`docs/library/checking-a-quantitative-claim/`) was written the
same morning from a web survey, and this was its first page.

### 1. The look, and how it was chosen

Three previews of the same real chart were offered on one sample page: an oscilloscope, a microfiche reader, a
telephone switchboard. The judge picked the oscilloscope. Two things confused the judge on the way, and both were the
builder's fault:

- **An unlabelled grid.** The microfiche preview had a 7 × 14 grid of squares with one lit, meant as a fiche card's
  frame map. The judge asked "i am not sure what this is?". A picture with no label, in a page about checking claims,
  broke the entry's own first principle, that every element carries something you can check.
- **The description of the preview page.** The judge asked "is there some other page I should be looking at?". A
  preview page needs one plain sentence: it is one sample page, the looks are stacked, pick one.

The process, for METHOD step 2c: a digital storage oscilloscope draws each input as a trace on a 10 × 8 graticule, in
a fixed colour per channel, with the scale settings printed on the screen and cursors that read values off the trace.
The constraint that carries the argument: a scope never shows a trace without its scale. That became a settings line
on every chart ("x: prompt tokens, logarithmic · y: US$ per request · prices 6 Dec 2026"), which is the entry's rule 5
(conditions beside the chart) in the instrument's own form. The vendor's published figures became saved reference
traces, in white; our measurements are channel 1.

### 2. The entry's rules on a real page

- **Rule 2 (the headline states the finding).** Every chart headline and verdict sentence is computed from the data
  in the page's script, not typed, so a headline can't drift from its numbers. This caught one overstatement before
  it shipped: 105 ÷ 19 rounded to "6×" when it is 5.5×, so ratios under 10 now keep one decimal.
- **Rule 4 (the reader sets the disputed assumption).** Two figures have controls: output length on the price chart,
  and model shape and starting length on the compute chart, which steps through fixed lengths (a free slider
  produced numbers like 102,687, which read as noise).
- **Rule 6 (limits as sentences with numbers).** One limit was written before it was checked and was false: that the
  model's reasoning text could be read in the run files. The vendor returns it as an encoded string. Checking every
  limit against the data, not just every claim, is not in the entry yet.

### 3. Faults that only showed in the build

- **A phone page 722 px wide.** Two status labels and the chart settings lines were set to `white-space:nowrap`, and
  one settings line held a long model description. An overflow check that listed only the first five offenders showed
  only the (intentionally scrolling) section links, and missed them. Hiding sections one at a time found it.
- **The validator against the process.** A scope's channel 1 is a bright yellow trace. The dark-mode lightness band
  (OKLCH L 0.48–0.70) allows only an olive yellow (`#9ea327`), and the validator's band was followed. The page reads as
  a scope anyway, so the band cost less than expected.

### 4. The judge's verdict on the first version: not "one item at one time"

After the first version was published, the judge wrote that the page "does not explain the findings clearly and cleanly
enough, one item at one time". The entry's six rules were all met on that version, so this is a fault the rules don't
catch. Three things were wrong, found with the research-legibility census:

- **Terms used before they were explained: about 30.** Token, context window, time to first token, attention, FLOP,
  reasoning, output allowance, seed, schema, tokenizer, and the oscilloscope's own REF and CH1 labels on the chart
  settings lines. After the rewrite, about 3 remain (JSON, API, logarithmic), all in method details.
- **Several findings packed into one place.** Verdict paragraphs carried three or four findings each, and two chart
  headlines joined findings with a semicolon. The rewrite gives each finding its own heading and its own figure, and
  the overview became a numbered list of findings, one per line, each with a small captioned trace.
- **No running example, and no chronology.** The test's four questions were described in the abstract. The rewrite
  shows one real log (eight of its 97,248 lines, with line numbers) and what the model answered to each question. A
  new section, "How the test changed as it ran", keeps the reversals: streaming that couldn't time reading, reasoning
  that came back encoded, requests that ran out of room and were sent again.

The fix was more words, not fewer: the page's visible text grew from 3,509 to about 4,600 words.

### 5. The same request for room, on a second page

After the rewrite went live, the judge wrote: "the font size, the organization, is a bit too small and less breathy".
The page had a 17px body, 12px chart labels, about 34px between one finding and the next, and charts 360px tall.
What went live instead:

- body text 19px with a 1.7 line height, and the opening paragraphs, verdicts and list of findings at about 21px;
- chart labels 14px, captions and source lines 15px to 17.5px, headings up to 58px;
- about 72px between findings, and 26px to 30px of padding inside each chart's screen;
- charts about 430px tall.

It is the second time. On 3 December, on the post-quantum map, the judge asked for "more spacing for breathing room",
and that page went to an 18px body with a 1.7 line height (the 2026-12-03 note below, section 2). This page then
started smaller than that, at 17px. The lesson was kept as a note about that page and its style, so a page in a
different style, built three days later, didn't inherit it.

The two pages share no style: one is the field-magazine look, this one an oscilloscope. So the request for room doesn't
come from the field-magazine style's "dense, never empty" rule, which bears on T-056. For an agent: start a reading page
at a 19px body and leave about 70px between blocks, whatever the style, and shrink only if the judge asks.

Questions raised: whether the entry's six rules beat an unguided agent is T-059, unchanged by this note. Two candidate
rules came out of this page: that limits are checked against the data like claims (section 2), and that each finding
gets its own heading and figure, with its terms defined where they first appear (section 4). The next use of the
entry can test both.

---

## 2026-12-04 · A second page in the same look, and three name clashes in two days

**The page.** "What a model download can prove": whether the checks that run when you download an open model would
notice a fact planted with ROME ([live](https://rubix982.github.io/open-concept-lab/demos/model-download-checks/);
source `open-concept-lab/security/model-download-checks/index.html`). It was built the day after the post-quantum map
by copying that page's stylesheet and markup and changing only the content.

### 1. The judge asked for a new look

On seeing it, the judge wrote: "new colored page, new theme + new kind of styling is wanted". Three directions were
offered: a baggage X-ray screen, a cyanotype blueprint, and Pakistani truck-art enamel painting. The judge picked the
baggage X-ray. So on this page, a theme carried over from the previous page read to the judge as the same page again,
not as a house style. That is one request, made while building, not a blind pick (T-058).

### 2. The X-ray look, worked out from the process (METHOD step 2c)

- **The process.** A conveyor pulls a bag through a fan of X-rays, so the image builds one line at a time. Two
  detector energies sort what the rays pass through into material classes, and the software paints each class one
  false colour, with brightness standing for thickness.
- **Its constraint, which carries the page's argument.** The scanner sees material and density, never meaning. The
  masthead shows a model copy clearing the scan, with the planted fact inside one weight file in the same colour as
  everything around it.
- **The imperfections kept.** Faint scan lines on every image panel, a soft glow where an edge meets air, and darker
  colour where things overlap.
- **The values.**
  - Ground `#07111a`, text `#e8f1f5`.
  - Orange `#ff9f43` for organic (the weights), green `#5fd38d` for mixed (configs), blue `#4aa8ff` for dense (code).
  - Red `#ff4d6d` only for an alarm box.
  - Type: Barlow Condensed 600 for headings, JetBrains Mono only for scanner readouts, and Atkinson Hyperlegible Next
    at about 430 for reading.
- **What the colour roles rest on.** The orange, green and blue convention of common baggage-scanner displays,
  which was not checked against a manufacturer's manual. There is no process page for baggage scanners yet;
  `processes/film-radiography.md` is the nearest.

### 3. Three name clashes from copying a page

All three were invisible in the code and showed only in screenshots.

- **2026-12-03, a class.** The post-quantum page's sticky section bar shared `.bar` with its 8px coverage bars and
  collapsed to 8px (entry below).
- **2026-12-04, a class again.** The new signature panels were first named `.sg`. The copied stylesheet already used
  `.sg` for the post-quantum handshake's segments, with `white-space:nowrap` and `overflow:hidden`, so the captions
  ran on one line and were cut off. They are `.sigs` now.
- **2026-12-04, an ID.** The masthead drawing was `<svg id="scan">`, and the scan-line texture was
  `<pattern id="scan">`. `getElementById` returns the first one in the document, which was the pattern, so the
  drawing was painted into the hidden definitions and the screen showed nothing. A check for elements past the
  window's edge found it, because it listed shapes inside the hidden SVG.

The fix each time was a rename. The lesson for an agent: when a new page starts from an old one, write a new
stylesheet rather than copying the old one, or before the first screenshot, list the class names the two share and
check for duplicate IDs. After the third clash, this page got a stylesheet written from scratch.

Opened: T-058.

---

## 2026-12-03 · The field-magazine style on a dark security reference page

**The page.** A map of post-quantum cryptography libraries: 16 libraries across 8 languages in a filterable table, size
charts, a drawing of hybrid TLS as two locks on one lid, RIGHT / WRONG panels, and 48 numbered references. It's long,
it's mostly technical detail, and a reader comes back to it to look things up. C-011's one complaint about this style
was that technical details were harder to navigate. The page was built as a claude.ai artifact, which runs inside a
cross-origin frame, and is served on Open Concept Lab
([live](https://rubix982.github.io/open-concept-lab/demos/pq-library-map/); source
`open-concept-lab/security/pq-library-map/index.html`).

**What the agent was given.** `docs/library/art-styles/hand-inked-two-colour-field-magazine.md`, applied to a page that
already existed. The page's first version was on a plum-black ground (`#1a0f1f`) with a rose accent (`#ff8fa3`), taken
from a worked example in the artifact server's design guide. That guide's list of things to leave out includes "cream
with a serif and rust", which is C-005's default. The `press` treatment wasn't used (T-013).

CSS values are read from the saved versions of the page. The judge's words are quoted as typed.

### 1. The section links

The judge's first report came with the request to use the style: "i am unable to jump for parameter sets, writing your
own". The scroll landed in the right place, but the underline on the section bar was one section late. Browsers ignore
an IntersectionObserver's `rootMargin` inside a cross-origin frame, and the section tracker depended on it. jsdom tests
can't see this. Working out the current section from the scroll position fixed it, checked in Chromium inside a
sandboxed cross-origin frame.

A second fault came with the restyle. The sticky section bar shared the class `.bar` with the table's coverage bars,
which are 8px tall, so the section bar collapsed to 8px too. It was renamed `secnav`.

The style file already says to add an index or jump links with the dense layout. The page got an "In this issue" box
with § numbers, the sticky bar of section links, and filters on the table. After the two fixes the judge raised nothing
more about finding things. That isn't the same as the dense layout being easy to navigate now.

### 2. Width and spacing

The style version followed the file: 1180px wide, a Century Schoolbook body at 16.5px, and boxes packed close. The judge
asked to "make the page wider, the font more relaxed to read and the content with more spacing for breathing room". The
page went to 1440px, the body to Literata at 18px with a 1.7 line height, and the space between sections roughly
tripled. The agent said this pulls against the style's "dense, never empty" rule and against C-010's "empty spaces"
tell. The judge's next message was "like ,,,, moore wider". The page went to 1840px. Paragraphs stay at 74 to 80
characters (`max-width` 74ch to 80ch), while the table, charts and drawings use the full width.

So the judge asked twice for more room, after being told the style says the opposite. Two readings fit, and they lead to
different rules. In the first, the style's density belongs to the printed page and doesn't carry over to a long
reference read on a screen. In the second, density means filling the width with content. At 1180px on a wide monitor
the page had broad empty margins at the sides, which is the kind of empty space C-010 named, and the extra spacing went
between lines and sections rather than into blank areas. Neither reading has been tested (T-056).

### 3. Palette

The style version used the file's white page, ink `#1A1A1A` and spot `#3F6E96`. In the same message as the second width
request, the judge wrote: "also i really liked the purple themeing! it made it look more relaxing!"

The page went back to the plum ground and kept the style's structure and drawings:

| Role | Value |
|---|---|
| Page | `#1a0f1f` |
| Text | `#ece4f0` |
| Marks, links, selected buttons | rose `#ff8fa3` |
| Large filled shapes (crates, locks, packet bars) | dusty rose `#c4718a`; full-strength rose was loud at that size |
| Line work | lilac `#cbbbe0` |
| Secondary marks | `#8f7aa8` |

That breaks the style's palette in two ways: the ground is dark and tinted, and there is more than one spot colour. The
judge kept it and called it relaxing. No blind pick has compared it with the white version (T-055).

### 4. Type weights

After the repaint, Impact still set everything from the headlines down to small buttons, next to Literata at weight
400 on the dark ground. The judge said: "font size is a bit mismatched, too think then too light" (*think* for *thick*). The
fix narrowed the gap from both ends:

- headlines in Oswald 600;
- labels, buttons and table heads in IBM Plex Sans Condensed 600;
- the body in Literata's variable weight at 440, 18.5px with a 1.72 line height.

The judge had it pushed live.

C-011's winning page (`runs/c011/arm-b.html`) uses the same kind of pairing, Impact with Century Schoolbook, on white,
and no weight complaint came up in that card. There are two possible reasons the gap showed up here. The dark ground
may change how the two weights compare, or this page is much longer and also uses Impact for small controls. T-057 asks
which.

### 5. Drawings

Four collisions in the SVG drawings only showed in screenshots at other widths:

- the labels on the shelf of crates ran over their counts, so the counts became dots;
- tags on the size chart overlapped each other;
- a label on the WRONG panel overlapped;
- a callout ran off a phone screen.

Screenshots at desktop and phone widths before each round found them. The page's interaction tests didn't.

### 6. The voice

The style file lists security notices as a case where its voice is wrong. This page is a security reference, and it
used a plainer version of the style's voice: second person, wry headlines ("Already on the shelf", "Two locks on one lid",
"Don't forge the lock"), and a numbered reference on every claim. The judge didn't object. That's one page. A reference
that helps someone choose a library is a different job from a notice about a breach, so the exclusion may only need
narrowing to notices.

### 7. Around the page

Two requests were about the site the page sits on rather than the page:

- Each demo opened on its own with no way back to the site: "all demos ... seem independent, which they are, but I
  would prefer having one header on the top injected that lets the user navigate back". Every demo now gets a header
  injected into it: site / Built / topic / title, and "← All demos" back to its topic on `/built`. It sits in a shadow
  root, so the demo's CSS can't change it. A page that fills the screen gets a small tab the reader can close instead.
  That means scrolling is locked, the body is one viewport tall, or the page has its own bar pinned to the top. This is
  C-010's missing-header tell at the level of a site.
- On the `/built` grid, cards with a picture sat next to cards with a placeholder: "screenshot here, but not screenshot
  there". Every card got a still.

Opened: T-055, T-056, T-057.

---
source: fact checks (Full Fact), chart pages and data insights (Our World in Data, Epoch AI), an LLM benchmarking site (Artificial Analysis), chart-writing advice (Datawrapper, the FT Visual Vocabulary), and interactive explainers (Distill's survey, Bartosz Ciechanowski, Google DeepMind's scaling book, Bret Victor)
source_family: multi-site
source_docs:
  - https://fullfact.org/economy/andy-burnham-joint-fastest-g7-growth/
  - https://fullfact.org/crime/nearly-half-of-religious-hate-crimes-target-muslims/
  - https://fullfact.org/politics/mps-500-winter-fuel-allowance/
  - https://fullfact.org/how-we-fact-check/
  - https://public.flourish.studio/visualisation/31021731/
  - https://ourworldindata.org/grapher/artificial-intelligence-training-computation (and its .svg export)
  - https://ourworldindata.org/grapher/life-expectancy (and its .svg export)
  - https://ourworldindata.org/scaling-up-ai
  - https://ourworldindata.org/redesigning-our-interactive-data-visualizations
  - https://ourworldindata.org/artificial-intelligence
  - https://epoch.ai/data-insights/ai-computing-capacity-additions-doubling
  - https://epoch.ai/data-insights/llm-inference-price-trends
  - https://epoch.ai/data-insights
  - https://artificialanalysis.ai/
  - https://artificialanalysis.ai/models/gpt-5
  - https://artificialanalysis.ai/methodology
  - https://artificialanalysis.ai/methodology/performance-benchmarking
  - https://github.com/Financial-Times/chart-doctor/tree/main/visual-vocabulary
  - https://www.datawrapper.de/blog/text-in-data-visualizations
  - https://www.datawrapper.de/blog/better-charts
  - https://www.datawrapper.de/academy/annotate-tab
  - https://distill.pub/2020/communicating-with-interactive-articles/
  - https://ciechanow.ski/gps/
  - https://ciechanow.ski/mechanical-watch/
  - https://jax-ml.github.io/scaling-book/
  - https://jax-ml.github.io/scaling-book/roofline/
  - https://jax-ml.github.io/scaling-book/transformers/
  - http://worrydream.com/LadderOfAbstraction/
  - http://worrydream.com/ExplorableExplanations/
  - https://mucollective.northwestern.edu/files/2017-ExplainingTheGap-CHI.pdf (on the NYT's "You Draw It")
  - https://pages.cs.wisc.edu/~yeaseulkim/assets/papers/2018_socialev_vis.pdf
problem: checking-a-quantitative-claim
also_teaches: [interactive-explainer, benchmark-reporting, data-publishing]
patterns: [claim-then-verdict, statement-headline, subtitle-defines-measure, unit-and-scale-on-axis, direction-cue, source-line-on-chart, data-download, inline-arithmetic, method-and-interval-below, limit-with-a-number, dated-corrections, reader-sets-the-assumption, sentence-introduces-figure, colour-keyed-terms, predict-before-reveal, worked-question-hidden-answer, same-data-other-view]
art_style: none fixed; the sources range from Full Fact's plain news layout to Ciechanowski's coloured 3D figures
tested_in: []
best_example:
---

# Checking a numeric claim with charts the reader can work: learned from fact-checkers, data publishers and interactive explainers

**Problem this entry is for:** someone has made a claim with a number in it, such as a price
ratio, a growth rate or a speed-up. The reader wants to know whether it holds, and doesn't
want to take the checker's word for it either. So the page has to show the claim, the
verdict and the evidence in a form the reader can follow and redo. What makes it hard: the
evidence is usually several numbers with conditions attached (which prompt length, which
model, measured when), and a claim can be true under one setting and false under another. A
mistake costs trust in both directions. Overstate the verdict and the page becomes its own
unchecked claim. Bury it and nobody learns anything.

**Use for:** fact checks of vendor or public claims, benchmark write-ups, replication notes,
analytical explainers whose argument rests on arithmetic.

> **Version note.** Written on 2026-12-06 from a survey of 31 pages, outside a card, while
> building the SubQ Savant check page (its use is in `docs/field-notes.md`, 2026-12-06). **Not
> blind-tested.** C-007 showed an entry can lose to an unguided agent that already does what
> it says, so the six rules are a hypothesis until T-059 runs. On its first page all six were met and the
> judge still found the findings hard to follow one at a time; what fixed that is in the field note, section 4.

## 1. Source

Read on 2026-12-06 by three survey agents, using WebFetch and the raw HTML fetched with plain
curl (its default User-Agent). Every quote used here was checked word for word against a page's
HTML or SVG export, either by the agent that found it or afterwards by downloading the page again.
Nothing was behind a login. The NYT's "You Draw It" page could
not be fetched, so that device is described from its authors' later papers (Kim, Reinecke,
Hullman, CHI 2017 and IEEE TVCG 2018).

| Family | Site | What was read |
|---|---|---|
| Claim checks | Full Fact | three fact checks (FF1 GDP growth, FF2 hate crime, FF3 winter fuel), "How we fact check" (FF4), FF1's Flourish chart |
| Data publishers | Our World in Data | two grapher pages and their SVG exports (OW1 AI training compute, OW2 life expectancy), the "Scaling up AI" article (OW3), the 2023 redesign note (OW4), the AI topic page (OW5) |
| | Epoch AI | two data insights (EP1 computing capacity, EP2 inference prices), the insights index (EP3) |
| Benchmarks | Artificial Analysis | home page, a model page (gpt-5), two methodology pages |
| Chart advice | Datawrapper, FT | three Datawrapper pieces (two by Lisa Charlotte Muth), the FT Visual Vocabulary README |
| Explainers | Distill, Ciechanowski, DeepMind, Victor | Distill's 2020 survey of interactive articles; "GPS" and "Mechanical Watch"; the scaling book's front page, roofline and transformer chapters; "Up and Down the Ladder of Abstraction" and "Explorable Explanations" |

The constraint that shapes them: a fact-checker or data publisher is read by people who
suspect it of bias, so every number has to be traceable without trusting the page. The
explainers have the opposite constraint: their content is settled, and the hard part is
getting a reader to see why.

Several sites draw their charts with JavaScript (OWID's grapher, Artificial Analysis, Epoch,
Flourish, Ciechanowski, Victor). For those, axes, ticks and hover behaviour weren't seen and
aren't reported. OWID's static SVG export was read instead.

## 2. Observed facts

### Constant: on every page checked within a family

- **Claim checks (Full Fact, 3 of 3).** A heading "What was claimed" with the claim in one
  sentence, then "Our verdict" with a verdict sentence, both at the top. The verdict wording
  varied: a bold label then a sentence ("Misleading." FF3), a bold sentence (FF2), a plain
  sentence (FF1). Every number in the body names its period and links its primary source
  (the ONS bulletin for July to September 2026, FF1; police recorded crime for the year to
  March 2026, FF2). FF4 states the rule: "We summarise the claims we're fact checking, and our
  corresponding conclusions, at the top of each article."
- **Data publisher charts (OWID 2 of 2, Epoch 2 of 2).** The chart title is a label, not a
  sentence ("Computation used to train notable AI models", OW1; "Computing capacity of AI
  chips sold each quarter by designer (H100e)", EP1). The sentence that states the finding sits
  elsewhere: the page headline ("New global AI computing capacity is doubling every 9 months",
  EP1) or the article prose. Below the chart: a source, a method, and a download of the data
  (OWID: CSV, JSON and code; Epoch: CSV and BibTeX).
- **OWID's chart face (OW1, OW2 SVGs).** A subtitle sentence says what the marks are ("Each
  dot is a notable AI model, placed by its publication date and the computation used to train
  it."). The axis label carries unit and scale ("Training compute (FLOP; plotted on a
  logarithmic axis)"), and ticks are written as words ("1 quadrillion"). A footer gives the data
  source and a note with a number in it ("may be off by a factor of about 30. About half of notable
  models have no compute figure and are not shown.").
- **Benchmark charts (Artificial Analysis, every chart on 2 pages).** The title is a label
  ("Output Speed"). The subtitle gives the definition, then the direction, after a middle dot:
  "Output tokens divided by total request time, including time to first token · Higher is
  better". The footer gives a count, such as "30 of 777 models".
- **Scaling book (every chapter read).** Each number carries its arithmetic inline, as code
  (`1e12 / 9.89e14 = 1.01ms`), and display equations end on the number. Bold run-in labels
  ("Definition:", "Takeaway:") state the result in a sentence. Each chapter ends in worked
  questions (5 on roofline, 8 on transformers) whose answers are collapsed under "Click here for
  the answer."
- **Ciechanowski (every figure on 2 pages).** No figure has a caption. The paragraph before each
  figure introduces it and ends in a colon: 93 of 93 figures on "Mechanical Watch", and all 41
  figures on "GPS" that follow a paragraph. Coloured bold words in the text name the parts and
  quantities drawn in the figure (460 on the watch page, 157 on GPS).

### Conditional: appears only when the claim or the data calls for it

| Device | Present when | Seen on |
|---|---|---|
| Statement as chart title | the chart is made for one argument, not reused | Datawrapper advises it ("Headlines are our hypotheses"); OWID's article chart carries the statement as annotations instead ("4.3x/year between 2010–2026", OW3) |
| Direction cue ("Higher is better") | the measure has a good direction | Artificial Analysis: 10 "Higher" and 5 "Lower" on the home page |
| Interval on the headline number | the number is an estimate from a fit | Epoch: "2.5× per year (90% CI: 2.3× to 2.7×)" (EP1), not in the lead, in "Analysis" below |
| A limit with a number | the data is thin or uncertain | Epoch: "Our main estimate rests on only ten quarters of data" (EP1); OWID's "off by a factor of about 30" |
| A negative result | the analysis tested something that didn't hold | Epoch: "we didn't find clear evidence for this" (EP2) |
| Measurement conditions | the numbers were measured, not collected | Artificial Analysis, on its methodology page only: about 1,000, 10,000 and 100,000 input tokens; "every 6 hours"; "the average of its run medians over the past 5 days"; "us-central1 region"; under concurrent load |
| Dated corrections and method versions | the page or method changed | Full Fact "Correction 27 November 2026" at the end (FF1); Artificial Analysis's method version 3.0.0, dated 3 November 2026, with the old headline method described |
| Reader-set parameter | the result depends on a setting the reader may dispute | Victor's reactive document: numbers in a sentence the reader drags, and "the consequences of your adjustments are reflected in the following paragraph"; Ciechanowski: a slider under 79 of 93 figures, with the sentence before saying what it does ("you can turn the arbor by dragging the slider:"); OWID's metric dropdown; Epoch's "View" selector (EP2) |
| Same data, another view | readers want to check the numbers behind the picture | OWID: chart, map and table (OW4); Artificial Analysis: a tab row that swaps a chart's form (bars, over time, against price) |
| Split bar for where time or money goes | a total has parts the claim depends on | Artificial Analysis: time to first answer token split into "Input processing" and "Thinking"; cost per task split into Answer, Reasoning, Cache Write, Cache Hit, Input |
| Predict before reveal | the reader has an intuition the data may contradict | NYT "You Draw It", per Kim et al. 2017: readers "draw their expectation of the data before presenting the observed data alongside their predictions"; Distill names it "Prompting Self-Reflection" |
| Colour shared by text and figure | the figure has parts the text keeps naming | Ciechanowski (above); scaling book: "contracting dimensions in red, and batched dimensions in blue" in equations and diagrams |
| Figures that build on earlier ones | the explanation has stages | Ciechanowski: GPS's maps run map0 to map5; "Let me bring up the relaxed spring one more time:" |

### Varies freely

Captions (Ciechanowski none; scaling book a bold "Figure:" below); layout of prose and figure
(Victor side by side, the others stacked); whether a fact check has any chart at all (1 of 3
on Full Fact, and that one a label-titled embed); colour and type (no two sites alike).

## 3. Why it works (the part that transfers)

- **Claim and verdict at the top, evidence after.** The reader came to learn whether the
  claim holds; the evidence is for checking that answer, so it can come second. Full Fact
  states this as policy (FF4). Datawrapper gives the same order for a chart: "Give the main
  statement first and the precise data explanation later."
- **The finding as a sentence, the measure as a definition.** A label title ("Output Speed")
  says what is plotted but not what to see. A sentence says what to see, and can be wrong.
  The sites that reuse one chart across many stories (OWID's grapher, Artificial Analysis)
  keep labels and put the sentence in the page headline. A one-off argument page has no such
  reuse, so its chart can carry the sentence.
- **Units, scale and direction on the chart face.** A reader who screenshots or skims sees
  the chart without the methods. "plotted on a logarithmic axis" and "Higher is better" stop
  the two commonest misreadings, of distance on a log axis and of which way is good.
  Datawrapper: "Don't just put units in the description, but also in axis labels, tooltips,
  and annotations."
- **Every number one step from its origin.** A suspicious reader checks the number they
  doubt most, so each number needs its own trail: a primary source link (Full Fact), a source
  line and download (OWID: "the source of the data is always displayed prominently"), or the
  arithmetic written out (scaling book). The trail has to be one step, because readers won't
  follow two.
- **Let the reader move the assumption.** A claim like "10x the input costs 100x the compute"
  is true at some settings and not others. A figure that opens at the claimant's setting
  and lets the reader move it shows where the claim stops holding without the checker having
  to choose the setting. Victor: a reactive document "allows the reader to play with the
  author's assumptions and analyses, and see the consequences". The sentence before the
  figure saying what the control does (Ciechanowski) means the reader doesn't have to discover
  the control.
- **Conditions and uncertainty beside the measurement.** A latency or accuracy number
  depends on when, how often and under what load it was measured. Artificial Analysis states
  these only on a methodology page, so its charts can't be checked from where they stand.
  Epoch puts the interval and the thin-data limit right under its chart, so they can.
- **Limits and negatives as sentences with numbers.** "Only ten quarters" can be checked and
  argued with; "results may vary" can't. A stated negative ("we didn't find clear evidence")
  stops the reader assuming the analysis found what it looked for.

## 4. Transferable rules (for an agent building a page)

1. **Each claim under test appears in the claimant's own words, with the date and a link to
   where it was said, and a one-sentence verdict sits directly under it, before any
   evidence.** Check: for every claim, quote, date, link and verdict sentence come before the
   first chart about it.
2. **Each chart's headline is a sentence stating what the reader should see, with its
   number; the subtitle defines what is measured; units, scale (if logarithmic) and direction
   (if one way is better) are on the chart face.** Check: no chart title is a bare label,
   and a screenshot of any chart alone still says its unit and scale.
3. **Every number on the page can be traced in one step:** a source line on its chart (who,
   when retrieved, link), its arithmetic written inline (`a ÷ b = c`), or a link to the data
   file or script that produced it. Check: pick any number; its origin is one click or zero
   clicks away.
4. **Where a verdict depends on a setting the reader might choose differently (an input
   length, a model, a price tier), the figure lets the reader change it and updates the
   numbers it shows. It opens at the claimant's own setting, reads correctly without being
   touched, and the sentence before it says what the control does.** Check: each such
   figure has a control, a default equal to the claim's setting, and an introducing sentence
   naming the control.
5. **Measured results carry their conditions and uncertainty on or beside the chart, not
   only in a methods section:** when measured, how many runs per point, what a timing
   includes, and the spread or interval. Check: each measured chart shows n and the date
   within the figure or its footnote.
6. **Limits and negative results sit next to the result they qualify, each as a specific
   sentence with a number; corrections are dated at the end.** Check: no limit appears only
   in a general disclaimer, and every correction has a date.

## 5. When it doesn't apply

- **One official number.** Full Fact gave a chart in only 1 of 3 checks. When the evidence is
  a single figure from a primary source, a sentence with the number and a link beats a
  chart.
- **A reused chart or a dashboard.** OWID's grapher and Artificial Analysis serve many readers
  and stories from one chart, so they keep label titles and put long conditions on a methods
  page. Rule 2's statement title and rule 5's conditions-beside-the-chart are for a page
  making one argument.
- **A settled explanation.** Ciechanowski and Victor carry no source lines, because nobody
  disputes how a watch works. Rule 3 is for numbers someone might doubt.
- **The cost of interaction.** Distill's survey names it: interactive articles take
  "significantly more time and effort than a static article", web technology changes "could
  break interactive content after just a few years", accessibility "is an open challenge", and
  "interactivity may be distracting to readers or the functionality may go unused". Rule 4
  therefore asks that each figure read correctly at its default. Interactivity is the
  checker's offer, not the evidence.
- **Predict-before-reveal needs an intuition to test.** It worked for parents' income and
  college attendance, where readers have a guess. For a technical claim most readers can't
  guess at (FLOPs per token), asking for a prediction is a quiz, not a reveal.
- **What wasn't seen.** Hover behaviour, axis ticks and source lines inside JavaScript charts
  on OWID's grapher, Artificial Analysis, Epoch and Flourish, and the NYT page itself. No rule
  here rests on them.

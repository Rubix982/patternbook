# Field notes

What happened when the library was used on a real page outside a card: what the judge asked to change while the page
was being built, what changed in reply, and faults that only showed up in the build. None of it is a blind pick, so a
note doesn't change a rule by itself. The questions a note raises go into `threads.md`, and the style or entry it
concerns points back here.

Newest first.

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

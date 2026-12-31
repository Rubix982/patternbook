---
name: plain-story
description: Sketch the story of a piece of work so that someone new to the field can follow it, then check it before anything is drawn, filmed or published. Use when explaining research, a result, a system or a tool to people outside the area — a video script, a post, a talk, a page's opening, a README's first paragraph, a thread — and whenever the user says it should be simple, a story, a narrative, readable by anyone, "explain it like I'm new to this", or that a draft "assumes too much", "is full of jargon" or "has no story". Writes the story as beats (one idea each, why first, the running example followed through, every term explained where it first appears, the main point said in words, the limits kept), then runs check_story.py, which fails on field words used before they are explained, internal names, numbers with nothing to compare to, a missing why, main point or limits, titles that tease instead of stating the finding, and lists of counted fragments. patternbook's video kit runs the same check on every video page.
---

# Plain story

A story a newcomer can follow is not a summary of the work with the hard words left in. It starts from what people
are trying to do, follows one example the reader can hold, and gives each new idea when the previous one has made
the reader ask for it. This skill sketches that story and checks it before any picture is made, because once the
pictures exist the words get fitted around them.

It comes from one failure. The epistasis video of 2026-12-30 passed every check in the video kit, and its viewer
said: *"it doesn't explain anything simply, it assumes vast built knowledge, there is no simple story or narrative
around it, no one can read this outside of mechanistics."* Its captions are `examples/before.md`; the rewrite they
agreed to is `examples/after.md`. `check_story.py` fails the first on every fault the viewer named and passes the
second.

## The procedure

1. **Name the newcomer.** One line: what they know (everyday life, maybe what an AI chatbot is) and what they don't
   (anything inside the field). Write for them, not for the people who would review the work.
2. **Write the main point first, in their words.** One sentence they could prove wrong. For the epistasis video:
   *"The score counts how far each dot is from the line, not which side it's on. That is where most of this
   epistasis comes from."* If it can't be written without field words, the story isn't ready.
3. **Lay the beats on a spine** (below). One idea a beat, at most 26 words and two sentences. Each beat answers the
   question the one before it raised; if a beat answers a question nobody has asked yet, move it.
4. **Explain each word where it first appears, meaning beside the name.** "Biologists call this epistasis: one
   gene's effect depends on which other genes are there." Better still, avoid the word: "connections", not "edges";
   "the small part", not "the circuit". Internal names (ticket ids, model addresses like head 10.7, file names)
   never appear; say what the thing does ("a connection that was holding the answer back").
5. **Call each thing by one name, given with its meaning before it is used.** "keeps the swap if it lowers the
   score", then "The score is the dots' average distance from the line." A second name makes the reader think it is a
   second thing, and a word already taken can't be reused: once "the small part" is the kept connections, a head of
   the model is not "a part of the model". On 2026-12-31 "score" was used for two different measures in the post.
6. **Give every number something to compare with**, in the same beat: "887 of the 1,000 dots", "41%, against the 14%
   the paper found". A bare "6.48" means nothing to a newcomer. If the number has no everyday unit, show it as a
   length, and say what it is a share of: "90% of the flip" read as 90% of the swaps; "90% of the change from hurting
   to helping" doesn't.
7. **Write sentences, not lists of fragments.** A scope or summary line has a subject and a verb, in the order things
   happened: "I tested only one model on one task, and ran the search three times", never "GPT-2 small, one task, 162
   connections kept, three search runs." If the same thing is said nearby, cut the repeat instead of compressing it.
8. **Follow one example all the way through.** The same sentence (April and Sal), the same swap (swap 8). A
   newcomer can hold one case; a second one makes them start over.
9. **Find the everyday comparison only after the mechanism is shown**, and only if it maps exactly ("throwing softer
   hurts when you land short and helps when you land long"). If it maps only partly, leave it out.
10. **Keep the limits.** Simple is not fewer qualifications: "That alone accounts for 90% of the change from hurting
    to helping, or 61% done the other way round." A hedge the evidence needs stays (CLAUDE.md, the plain-words test).
11. **Mark three beats**: `role: why` on the opening (in the first two beats), `role: turn` on the main point,
   `role: limits` on what the claim does not cover.
12. **Write the title last: the main point, in everyday words.** It is read first, so it states the finding and shares
    the turn beat's words. Never a teaser ("The swap that hurt, then helped" opened a video whose finding was that the
    swap did the same thing both times), a twist, a question or a topic.
13. **Run the check and read the narration aloud.** Fix every FAIL. Then read the paragraph it prints straight
    through: could the newcomer from step 1 retell the story after hearing it once?
14. **When a reader names a problem, revise against the writing brain** (agentic-crafter's writing-brain skill), using
    the cards for that problem: a renamed term (write.one-name-per-thing), sentences that don't follow
    (write.old-before-new), a title that hides the point (write.point-in-the-title). On 2026-12-31, after the viewer
    called a line "AI writing", that reading found what the check can't: one word for two measures, a word ("flip")
    never named, sentences that start with what's new. Don't draft with it: in the writing brain's own blind test the
    user preferred explanations written without it in 7 of 8 pairs.
15. **Only then make the pictures**, one per beat, moving with what the beat says.

## The spine for a research result

| | beat | in the epistasis video |
|---|---|---|
| why | what people are trying to do, and why | researchers look for the small part of a model that does one job |
| example | one case a newcomer can hold | finish the sentence with the right name: Sal, not April |
| measure | how success is seen, shown before it is named | a bar for how strongly it picks Sal |
| setup | the method, one step a beat | keep 162 of 32,491 connections; 1,000 sentences as dots around a line; a search that swaps connections |
| claim | what someone else says, so there is something at stake | a paper: swaps the search kept would often have hurt at the start |
| name | the field's word, once it is understood, with its meaning beside it | epistasis |
| finding | what you found, beside the claim's number | 81 of 197 (41%), against the paper's 14% |
| follow | the example taken through the finding | swap 8 at the start, then where it was kept |
| turn | the main point, in words | same effect both times; only the side of the line changed |
| comparison | an everyday case that maps exactly | throwing at a target |
| how much | the size, with the hedge | 90%, or 61% measured the other way round |
| limits | what it does not cover | the rest may be real; one model, one task, three runs |
| where | where to check it | the writeup, the data and code |

For **how something works**, the spine is: why, example, the input, each step as a change to the example, the turn
(the one step that makes it work), what breaks it, where. For **a tool**: who has the problem, the problem in their
words, what they do today, the tool doing it on their example, the turn (what it saves), what it can't do, where.

## The check

```sh
python3 check_story.py STORY.md            # one beat per line; "{role: why; defines: x}" at a line's end marks it
python3 check_story.py POST.md --prose     # a post or a page's opening: split into sentences, roles not asked for
python3 check_story.py STORY.json --labels LABELS.json   # with on-screen labels, checked against the beat playing
python3 check_story.py POST.md --prose --title "TITLE"    # and a title, which must state the main point
python3 test_check.py                      # the rules on planted cases and on the before/after captions
```

`terms.txt` is the list of field words; a story adds its own (`--terms`, or `terms` in the JSON). patternbook's
video kit (`video/make.mjs`) runs this check on every page that sets `window.__story`, with the page's labels and its
titles (the tab, h1, #title), and puts each failure in the report's "To fix". interp-writeup runs it on the post and the page's opening.

## Limits

- Built from one video and one viewer's reaction (2026-12-30/31). The spine is that story's; the other two are
  untested.
- The check catches words, labels, bare numbers, missing roles, teaser titles and lists of counted fragments. It
  can't see two names for one thing, new information before old, whether the beats are in the order a newcomer would
  ask for them, or whether the comparison maps; step 13's reading aloud is for that, and step 14 when a reader has
  named a problem.
- The list rule is narrow on purpose: three or more parts, two of them short and led by a count. Other lists without
  a verb pass it.
- The field-word list is for AI research. Another field needs its own list.

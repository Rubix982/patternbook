#!/usr/bin/env python3
"""Tests for check_story.py: the epistasis video's captions before the rewrite must fail on each thing its viewer
found, the captions after it must pass, and each rule must fire on its own planted case and stay quiet on a fine one.
    python3 skill/plain-story/test_check.py
"""
import json, sys, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check_story as cs

TERMS = cs.load_terms()
results = []


def case(name, ok):
    results.append((name, bool(ok)))


def found(r, kind, term=None):
    return any(f["kind"] == kind and (term is None or f["term"].lower() == term.lower()) for f in r["fails"])


before = cs.check(cs.load_story(HERE / "examples/before.md")[0], TERMS)
case("before: 'circuit' used unexplained", found(before, "term", "circuit"))
case("before: 'head 10.7' is a model address", found(before, "label", "head 10.7"))
case("before: '6.48' has nothing to compare with", found(before, "number", "6.48"))
case("before: 'epistasis' is named, not explained", found(before, "term", "epistasis"))
case("before: no why, no turn, no limits", all(found(before, "roles", r) for r in ("why", "turn", "limits")))

after = cs.check(cs.load_story(HERE / "examples/after.md")[0], TERMS)
case("after: nothing to fix", not after["fails"])
case("after: no warnings", not after["warnings"])

one = lambda say, **k: cs.check([{"say": "Why it matters.", "role": "why"}, {"say": say, **k},
                                  {"say": "The point.", "role": "turn"}, {"say": "Limits.", "role": "limits"}], TERMS)
case("explained with a colon passes", not one("Call this a circuit: the small part that does the job.")["fails"])
case("explained with 'X, a ...' passes", not one("The loss, a score of how far off it is, falls.")["fails"])
case("named without its meaning fails", found(one("The paper's name for this is epistasis."), "term", "epistasis"))
case("defines marks it explained", not one("Epistasis happens.", defines=["epistasis"])["fails"])
case("a ticket id fails", found(one("This closed E-009."), "label", "E-009"))
case("a file name fails", found(one("See loss_or_model.py for it."), "label", "loss_or_model.py"))
case("a decimal with a comparison passes", not one("It fell from 2.750 to 1.578.")["fails"])
case("a decimal at a sentence's end fails", found(one("Here, 6.48."), "number", "6.48"))
case("an arXiv number is not a bare decimal", not one("The paper is arXiv 2612.35760.")["fails"])
case("a URL is not read for words", not one("See github.com/Rubix982/epistatic-circuits-check for it.")["fails"])
case("a long beat warns", one(" ".join(["word"] * 30) + ".")["warnings"])

beats = [{"say": "Why it matters.", "role": "why", "at": 0}, {"say": "Epistasis: one gene's effect depends on others.", "at": 10},
         {"say": "The point.", "role": "turn", "at": 20}, {"say": "Limits.", "role": "limits", "at": 30}]
case("a label using a term before its beat fails",
     found(cs.check(beats, TERMS, [{"text": "epistasis", "at": 2}]), "term", "epistasis"))
case("the same label after its beat passes", not cs.check(beats, TERMS, [{"text": "epistasis", "at": 12}])["fails"])
case("a label naming a model address fails", found(cs.check(beats, TERMS, [{"text": "head 10.7", "at": 25}]), "label"))

with tempfile.NamedTemporaryFile("w", suffix=".md", delete=False) as f:
    f.write("Researchers look at circuits. It is a field.\n\nThe circuit, a small part of a model, does one job.\n")
prose = cs.check(cs.load_story(f.name, prose=True)[0], TERMS, prose=True)
case("prose: split into sentences, roles not asked for", len(cs.load_story(f.name, prose=True)[0]) == 3
     and not found(prose, "roles"))
case("prose: a term used before the sentence that explains it fails", found(prose, "term", "circuits"))

with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
    json.dump({"beats": beats, "terms": ["swap 8"]}, f)
case("a story's own terms are checked", found(cs.check(cs.load_story(f.name)[0] + [{"say": "Take swap 8 now."}],
                                                       TERMS + cs.load_story(f.name)[1]), "term", "swap 8"))

# titles (2026-12-31: a hook title survived the story's rewrite, because nothing read it)
turned = [{"say": "Why it matters.", "role": "why"}, {"say": "Most of it comes from how the score is counted.", "role": "turn"},
          {"say": "Limits.", "role": "limits"}]
title = lambda t: cs.check(turned, TERMS + ["GPT-2"], titles=[t])
case("title: a teaser fails", found(title("The swap that hurt, then helped"), "title", "a teaser (“The X that …”)"))
case("title: a twist fails", found(title("It hurt, then helped"), "title", "a twist (“…, then …”)"))
case("title: a question fails", found(title("Is it the score?"), "title", "a question"))
case("title: a field word fails", found(title("Most of the epistasis comes from how the score is counted."), "title", "epistasis"))
case("title: no word from the main point fails", found(title("A careful look at a recent paper."), "title", "point"))
case("title: the finding in everyday words passes",
     not title("In a small AI model, most of what looks like connections depending on each other comes from how the score is counted.")["fails"])
with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
    json.dump({"beats": turned, "titles": ["The swap that hurt, then helped"]}, f)
case("title: a story file's titles are read", len(cs.load_story(f.name)[2]) == 1)

# counted fragment lists (2026-12-31: "GPT-2 small, one task, 162 connections kept, three search runs.")
case("list: counted fragments in a caption fail", found(one("GPT-2 small, one task, 162 connections kept, three search runs."), "list"))
case("list: 'one model, one task and three runs' fails", found(one("This is one model, one task and three runs."), "list"))
case("list: the same said as a sentence passes", not one("I tested only one model on one task, and ran the search three times.")["fails"])
case("list: two counted parts and a 1,000 pass",
     not one("Swap 8 weakened the answer both times: on 955 of the 1,000 sentences at the start, and on 952 where it was kept.")["fails"])
case("list: a label ending in a full stop is read as prose",
     found(cs.check(beats, TERMS, [{"text": "One model (GPT-2 small), one task, three search runs.", "at": 25}]), "list"))
case("list: a chart label without a full stop is left alone",
     not cs.check(beats, TERMS, [{"text": "887 further, 113 closer, 0 the same", "at": 25}])["fails"])

for name, ok in results:
    print(("ok  " if ok else "FAIL") + "  " + name)
bad = [n for n, ok in results if not ok]
print(f"\n{len(results) - len(bad)} of {len(results)} pass")
sys.exit(1 if bad else 0)

#!/usr/bin/env python3
"""Check that a story can be followed by someone new to the field, before any picture is made for it.

    python3 check_story.py STORY [--labels LABELS.json] [--title TEXT] [--terms EXTRA.txt] [--prose] [--no-limits] [--json]

STORY is one of:
  .json  a list of beats, {"say": ..., "role": "why" | "turn" | "limits", "defines": [...], "at": seconds}, or
         {"beats": [...], "terms": [...], "titles": [...]} with terms that only this story uses and the titles a reader
         sees (a video page's window.__story; patternbook's render.mjs adds the page's titles)
  .md / .txt  one beat per line ("- " or "1. " in front is fine); "{role: why; defines: epistasis}" at the end of a
         line marks it. With --prose, a text in paragraphs (a post, a page's opening) is split into sentences.
LABELS is the other text a reader sees, [{"text": ..., "at": seconds}], such as a video's on-screen labels. Labels are
checked for the same words, against the beat that was playing when they first appeared.

What fails, and why each rule exists (the 2026-12-30 epistasis video's captions broke every one, and its viewer said
"it assumes vast built knowledge ... no one can read this outside of mechanistics"):
  term     a field word (terms.txt) used before a beat explains it. A beat explains a word when it says what the word
           means: "call this X", "X: ...", "X, a ...", "X is a ...", or the beat lists it under defines.
  label    an internal name: a ticket id (E-009), a model address (head 10.7, a10.h7, L9H6), a file name.
  number   a decimal with nothing to compare it to in the same beat ("Here, 6.48."): the reader can't tell if it's big.
  roles    no beat in the first two saying why anyone cares (role why); no beat saying the main point in words
           (role turn); no beat giving the limits (role limits; --no-limits for a story that makes no claim).
  title    a title that withholds its point: a teaser ("The X that ..."), a twist (", then ..."), a question or a
           topic; a field word in it; or no word shared with the main point (role turn). Added 2026-12-31, when "The
           swap that hurt, then helped" opened a video whose finding was that the swap did the same thing both times.
  list     a list of counted fragments ("GPT-2 small, one task, 162 connections kept, three search runs."), in a
           caption, a post or a label that ends with a full stop. Added 2026-12-31: it reads as machine writing, with
           no verb and no order.
Warnings: a beat over 26 words or 2 sentences (one idea per beat).
It also prints the narration as one paragraph, to read aloud. Exit status 1 if anything fails.
Standard library only.
"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
WORD_LIMIT, SENTENCE_LIMIT = 26, 2

INTERNAL = [
    (r"\b[A-Z]{1,3}-\d{2,4}\b", "a ticket or card id"),
    (r"\b(?:head|layer|neuron|unit|feature)s?\s+\d+(?:\.\d+)?\b", "a model address"),
    (r"\ba\d+\.h\d+\b|\bL\d+H\d+\b|\bm\d+\b(?=\s*(?:->|→))", "a model address"),
    (r"\b[\w-]+\.(?:py|js|mjs|json|jsonl|md|csv|ipynb|ya?ml|html)\b", "a file name"),
]
COMPARE = re.compile(r"%|\bof\b|\bthan\b|\bfrom\b|\bto\b|\bvs\.?|\bagainst\b|\bout of\b|\bper\b|\btimes\b|×|\bbetween\b", re.I)
DECIMAL = re.compile(r"(?<![\w.])\d+\.\d+(?!\w|\.\d)")
ARXIV = re.compile(r"\d{4}\.\d{4,5}")   # a paper's arXiv number, not a quantity
URL = re.compile(r"https?://\S+|\b[\w-]+(?:\.[\w-]+)*\.(?:com|org|io|net|ai|dev|edu|gov|co)\b(?:/\S*)?")
# A title that withholds its point: the shape of a teaser, where the finding belongs.
HOOK = [
    (re.compile(r"^(?:the|a|an)\s+[\w'’-]+(?:\s+[\w'’-]+)?\s+(?:that|who|which)\b", re.I), "a teaser (“The X that …”)"),
    (re.compile(r",\s*then\s+[\w'’-]+\W*$", re.I), "a twist (“…, then …”)"),
    (re.compile(r"\?\W*$"), "a question"),
    (re.compile(r"^(?:why|how|what|when|who)\b", re.I), "a question or a topic"),
]
STOP = set("""the a an and or but of to in on at by for from with as is are was were be been being it its this that these
those there their they them we our you your i my me not no so most more much many some any each all one two three over
into than then here what which who when where how why does did done have has had like just only very also""".split())
COUNT = r"(?:\d[\d,.]*%?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|several|a\s+few)"


def stems(text):
    out = set()
    for w in re.findall(r"[a-z][a-z'’-]{2,}", text.lower()):
        if w in STOP:
            continue
        for end in ("ing", "ed", "es", "s"):
            if w.endswith(end) and len(w) - len(end) >= 3:
                w = w[: -len(end)]
                break
        out.add(w)
    return out


def counted_list(sentence):
    """A list of counted fragments: three or more parts, two of them short and led by a count."""
    parts = [x.strip(" .;:") for x in re.split(r",\s+|;\s+|\s+and\s+", sentence) if x.strip(" .;:")]
    counted = [x for x in parts if re.match(rf"(?:only\s+)?{COUNT}\b", x, re.I) and words(x) <= 5]
    return len(parts) >= 3 and len(counted) >= 2


def sentences(text):
    return [x for x in re.split(r"(?<=[.!?])\s+", text.strip()) if x]


LIST_FIX = ("a list of counted fragments: write it as a sentence with a subject and a verb, in the order it happened "
            "(“I tested one model on one task, and ran the search three times.”)")


def load_terms(extra=None):
    out = []
    for path in [HERE / "terms.txt", *( [Path(extra)] if extra else [] )]:
        for line in Path(path).read_text().splitlines():
            line = line.strip()
            if line and not line.startswith("#"):
                out.append(line)
    return out


def term_re(term):
    return r"(?<![\w-])" + re.escape(term).replace(r"\ ", r"\s+") + r"(?![\w-])"


def explains(text, term):
    """Does this text say what the term means, right where it names it? Naming alone ("the name for this is X",
    "call this X") points back at a picture and leaves the word unexplained; the meaning has to sit beside it."""
    t = term_re(term)
    pats = [rf"{t}\s*:\s", rf"{t},\s+(?:a|an|the|which|where|one)\b",
            rf"{t}\s+(?:is|are|means|mean)\s+(?:a|an|the|how|what|when|where|one|each|any|whatever|just)\b"]
    return any(re.search(p, text, re.I) for p in pats)


def parse_marks(line):
    m = re.search(r"\{([^{}]*)\}\s*$", line)
    beat = {"say": line[: m.start()].strip() if m else line.strip()}
    if m:
        for part in m.group(1).split(";"):
            if ":" in part:
                k, v = (x.strip() for x in part.split(":", 1))
                beat[k] = [x.strip() for x in v.split(",") if x.strip()] if k == "defines" else v
    return beat


def load_story(path, prose=False):
    p = Path(path)
    if p.suffix == ".json":
        d = json.loads(p.read_text())
        return ((d.get("beats", []), d.get("terms", []), d.get("titles", [])) if isinstance(d, dict) else (d, [], []))
    text = p.read_text()
    if prose:
        text = re.sub(r"\n{2,}", "\n", text)
        sents = re.split(r"(?<=[.!?])\s+(?=[A-Z0-9\"“(])", " ".join(l.strip() for l in text.splitlines() if l.strip()))
        return [{"say": s} for s in sents if s.strip()], [], []
    beats = []
    for line in text.splitlines():
        line = re.sub(r"^\s*(?:[-*]|\d+[.)])\s+", "", line).strip()
        if line and not line.startswith("#"):
            beats.append(parse_marks(line))
    return beats, [], []


def words(s):
    return len(re.findall(r"[\w'’-]+", s))


def syllables(w):
    w = w.lower().strip("'’")
    groups = re.findall(r"[aeiouy]+", w)
    n = len(groups) - (1 if w.endswith("e") and not w.endswith(("le", "ee")) and len(groups) > 1 else 0)
    return max(1, n)


def check(beats, terms, labels=(), prose=False, limits=True, titles=()):
    fails, warns = [], []
    terms = sorted(set(terms), key=len, reverse=True)
    explained = {}   # term -> index of the beat that explains it
    for i, b in enumerate(beats):
        say = URL.sub(" ", b.get("say", ""))
        for term in b.get("defines", []) or []:
            explained.setdefault(term.lower(), i)
        for term in terms:
            if term.lower() in explained or not re.search(term_re(term), say, re.I):
                continue
            if explains(say, term):
                explained[term.lower()] = i
            else:
                fails.append({"kind": "term", "beat": i + 1, "text": b["say"], "term": term,
                              "fix": f"say what “{term}” means where it is first used (\"{term}: what it means\", "
                                     f"\"{term}, a ...\"), or use everyday words instead"})
                explained[term.lower()] = i   # report each term once
        for pat, what in INTERNAL:
            for m in re.finditer(pat, say):
                fails.append({"kind": "label", "beat": i + 1, "text": b["say"], "term": m.group(0),
                              "fix": f"“{m.group(0)}” is {what}: say what the thing does instead"})
        for m in DECIMAL.finditer(say):
            if not COMPARE.search(say) and not ARXIV.fullmatch(m.group(0)):
                fails.append({"kind": "number", "beat": i + 1, "text": b["say"], "term": m.group(0),
                              "fix": f"give “{m.group(0)}” something to compare with in the same beat, or show it "
                                     "as a length instead of a number"})
        for sent in sentences(say):
            if counted_list(sent):
                fails.append({"kind": "list", "beat": i + 1, "text": b["say"], "term": sent, "fix": LIST_FIX})
        n = words(say)
        s = len([x for x in re.split(r"(?<=[.!?])\s+", say.strip()) if x])
        if not prose and (n > WORD_LIMIT or s > SENTENCE_LIMIT):
            warns.append({"kind": "long", "beat": i + 1, "text": b["say"],
                          "fix": f"{n} words, {s} sentences: one idea per beat, so split it"})

    # labels: a term on screen before the beat that explains it
    starts = [b.get("at") for b in beats]
    def beat_at(t):
        k = 0
        for j, a in enumerate(starts):
            if a is not None and a <= t + 1e-6:
                k = j
        return k
    seen = set()
    for lab in labels:
        text = lab.get("text", "")
        if URL.fullmatch(text.strip()) or "/" in text:
            continue
        k = beat_at(lab.get("at", 0))
        for term in terms:
            key = (term.lower(), text)
            if key in seen or not re.search(term_re(term), text, re.I):
                continue
            seen.add(key)
            if explained.get(term.lower(), 10**9) > k:
                fails.append({"kind": "term", "beat": k + 1, "text": text, "term": term, "label": True,
                              "fix": f"the on-screen label uses “{term}” before the story explains it: "
                                     "relabel it in everyday words"})
        for pat, what in INTERNAL:
            for m in re.finditer(pat, text):
                fails.append({"kind": "label", "beat": k + 1, "text": text, "term": m.group(0), "label": True,
                              "fix": f"the on-screen label “{m.group(0)}” is {what}: say what it does instead"})
        if text.strip().endswith(".") and any(counted_list(x) for x in sentences(text)):
            fails.append({"kind": "list", "beat": k + 1, "text": text, "term": text, "label": True, "fix": LIST_FIX})
        if DECIMAL.fullmatch(text.strip()) and lab.get("still", False):
            fails.append({"kind": "number", "beat": k + 1, "text": text, "term": text, "label": True,
                          "fix": "a number alone on screen: label what it is and what it compares with"})

    # titles: the first thing a reader meets, so the finding in everyday words
    turn = next((b.get("say", "") for b in beats if b.get("role") == "turn"), "")
    for t in dict.fromkeys(x.strip() for x in titles if x and x.strip()):
        hook = next((what for pat, what in HOOK if pat.search(t)), None)
        if hook:
            fails.append({"kind": "title", "beat": 0, "text": t, "term": hook,
                          "fix": f"the title is {hook}: state the finding instead, in a sentence a newcomer could check"})
        term = next((x for x in terms if re.search(term_re(x), t, re.I)), None)
        if term:
            fails.append({"kind": "title", "beat": 0, "text": t, "term": term,
                          "fix": f"the title uses “{term}”, which a newcomer meets before anything explains it: "
                                 "use everyday words"})
        if turn and not stems(t) & stems(turn):
            fails.append({"kind": "title", "beat": 0, "text": t, "term": "point",
                          "fix": f"the title shares no word with the main point (“{turn}”): put that claim in the title"})

    if not prose:
        roles = [b.get("role") for b in beats]
        if "why" not in roles[:2]:
            fails.append({"kind": "roles", "beat": 1, "text": beats[0]["say"] if beats else "", "term": "why",
                          "fix": "open on why anyone would care: what people are trying to do, in everyday words "
                                 "(mark that beat role: why)"})
        if "turn" not in roles:
            fails.append({"kind": "roles", "beat": 0, "text": "", "term": "turn",
                          "fix": "say the main point in words, in one beat, instead of leaving it to a picture "
                                 "(mark it role: turn)"})
        if limits and "limits" not in roles:
            fails.append({"kind": "roles", "beat": 0, "text": "", "term": "limits",
                          "fix": "say what the claim does not cover: one model, one task, how many runs "
                                 "(mark it role: limits)"})

    narration = " ".join(b.get("say", "").strip() for b in beats)
    ws = re.findall(r"[A-Za-z'’-]+", narration)
    sents = max(1, len(re.findall(r"[.!?](?:\s|$)", narration)))
    ease = 206.835 - 1.015 * (len(ws) / sents) - 84.6 * (sum(map(syllables, ws)) / max(1, len(ws)))
    stats = {"beats": len(beats), "words": len(ws), "words_per_sentence": round(len(ws) / sents, 1),
             "reading_ease": round(ease)}
    return {"fails": fails, "warnings": warns, "narration": narration, "stats": stats}


def main(argv):
    if not argv or argv[0] in ("-h", "--help"):
        print(__doc__)
        return 0
    flag = lambda k: argv[argv.index(k) + 1] if k in argv else None
    prose = "--prose" in argv
    beats, story_terms, titles = load_story(argv[0], prose)
    titles = list(titles) + ([flag("--title")] if flag("--title") else [])
    terms = load_terms(flag("--terms")) + list(story_terms)
    labels = json.loads(Path(flag("--labels")).read_text()) if flag("--labels") else []
    r = check(beats, terms, labels, prose=prose, limits="--no-limits" not in argv, titles=titles)
    if "--json" in argv:
        print(json.dumps(r, indent=1, ensure_ascii=False))
    else:
        st = r["stats"]
        print(f"{st['beats']} beats, {st['words']} words, {st['words_per_sentence']} words a sentence, "
              f"reading ease {st['reading_ease']} (60+ is plain English)\n")
        print("Read it aloud:\n\n" + r["narration"] + "\n")
        for kind, items in (("FAIL", r["fails"]), ("WARN", r["warnings"])):
            for f in items:
                where = f"beat {f['beat']}" if f["beat"] else "story"
                print(f"{kind} {f['kind']:<6} {where}: {f['fix']}" + (f"\n       “{f['text']}”" if f["text"] else ""))
        print(f"\n{len(r['fails'])} to fix, {len(r['warnings'])} warnings")
    return 1 if r["fails"] else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))

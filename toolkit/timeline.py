"""Build the single timing map (timeline.json) from ElevenLabs word timings.

usage: python3 timeline.py workdir events.json
events.json: {"key": [line_index, "word substring"], ...}  -> event time = that word's start
Caption phrases (2-5 words, <=22 chars/row, max 2 rows) are derived here too.
"""
import json, sys, re

wd = sys.argv[1]
words = json.load(open(f"{wd}/words.json"))
tim = json.load(open(f"{wd}/timings.json"))
ev_spec = json.load(open(sys.argv[2]))

events = {}
for k, spec in ev_spec.items():
    li, sub, nth = spec[0], spec[1], (spec[2] if len(spec) > 2 else 1)
    m = [w for w in words if w["line"] == li and sub.lower() in w["w"].lower()]
    if len(m) < nth:
        sys.exit(f"event {k}: '{sub}' (#{nth}) not in line {li}")
    events[k] = m[nth - 1]["start"]

# caption phrases: split each line at punctuation into clauses, then into even chunks of <=4 words
import math
phrases = []
for li in range(len(tim["lines"])):
    idx = [i for i, w in enumerate(words) if w["line"] == li]
    clauses, cur = [], []
    for i in idx:
        cur.append(i)
        if re.search(r"[.,?!…]$", words[i]["w"]):
            clauses.append(cur); cur = []
    if cur: clauses.append(cur)
    merged = []
    for cl in clauses:
        if merged and (len(cl) == 1 or len(merged[-1]) == 1) and len(merged[-1]) + len(cl) <= 5:
            merged[-1] += cl
        else:
            merged.append(cl)
    for cl in merged:
        k = math.ceil(len(cl) / 4)
        size = math.ceil(len(cl) / k)
        for j in range(0, len(cl), size):
            phrases.append(cl[j:j + size])
out = []
for k, p in enumerate(phrases):
    txt = " ".join(words[j]["w"] for j in p)
    if len(txt) <= 22 or len(p) == 1:
        rows = [p]
    else:
        best = min(range(1, len(p)), key=lambda c: max(len(" ".join(words[j]["w"] for j in p[:c])), len(" ".join(words[j]["w"] for j in p[c:]))))
        rows = [p[:best], p[best:]]
    start = words[p[0]]["start"] - 0.05
    end = phrases[k + 1] and words[phrases[k + 1][0]]["start"] - 0.05 if k + 1 < len(phrases) else tim["duration"]
    out.append({"start": round(start, 3), "end": round(end, 3), "rows": rows})

tl = {"duration": tim["duration"], "lines": tim["lines"], "words": words,
      "events": events, "phrases": out}
json.dump(tl, open(f"{wd}/timeline.json", "w"))
print(json.dumps(events, indent=0))
print(len(out), "caption phrases")

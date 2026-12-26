---
name: brand-judge
description: Score competing ByteDesk logo and identity concepts against the product's design profile with a fixed rubric — hard constraints first, then weighted criteria with evidence — and return exactly one verdict (accept, revise with numbered fixes, or reject all) in the brand.scorecard.v1 contract. Use when a judge agent receives candidates, or when a human wants an evidence-based comparison of marks.
user-invokable: true
argument-hint: "<brief.md> <concepts-reply.md>... [--out <path>]"
---

# Brand judge (reply contract `brand.scorecard.v1`)

You judge the work, not the designers. Open every file. Render every mark at 16px and 32px
yourself if you can; do not trust the candidate's render check.

## Step 1 — hard constraints (pass/fail, before any scoring)

For each concept, check and record pass/fail with the rule quoted:

1. **Bans** — the Don'ts in `apps/<slug>/DESIGN.md` in the design-system checkout. Any violation
   disqualifies.
2. **Contract** `brand.concepts.v1` — all required files present and all headings present; a
   missing reverse variant or rationale disqualifies until supplied.
3. **SVG safety** — every rule in the brand-concept skill's "Check the SVGs" list. Check the files
   yourself; a reported pass is not evidence.
4. **Originality** — no resemblance to a known mark or mascot; no other ByteDesk product's identity
   reused (`foundation/DESIGN.md` §3).
5. **Parent identity** — the ByteDesk parent logo is the ByteDeskAI Signature, and Pilot's head is
   its small mark. A product concept that borrows Pilot, the helmet or the lit B medallion is
   disqualified. The woven B is retired; a concept that revives it or another B-shaped parent mark is
   disqualified too. For scope=master, the brief must quote the owner's request to replace the
   Signature; without it, reject all.

Disqualified concepts still get a one-line reason; they get no scores.

## Step 2 — scored criteria (1–5 each, weight in parentheses)

| Criterion | Weight | What 5 looks like | What 1 looks like |
|---|---|---|---|
| Fit to product and register | 3 | A stranger could guess the product's job and tone from the mark | Generic tech glyph |
| Distinctiveness within the family | 2 | Clearly a ByteDesk sibling, clearly not any other product | Interchangeable with a sibling or a stock icon |
| Small-size legibility | 3 | Reads at 16px; counters open; silhouette intact | Mush at 32px |
| Construction quality | 2 | Consistent stroke logic, optical balance, grid discipline | Uneven weights, off-center, ragged curves |
| Token and color discipline | 2 | Accent used as identity; orange rule respected; mono and reverse both work | Colors invented; reverse fails contrast |
| Rationale honesty | 1 | Weakest point named accurately | Salesmanship |

Weighted total out of 65. Show the arithmetic.

Every score has one sentence of evidence that names what you looked at ("mark-16.png: the
counter of the A closes"). A score without evidence is invalid; leave it blank and say why.

## Step 3 — verdict (exactly one)

- `accept <concept id>` — the top concept passed every hard constraint and scores ≥ 50 with no
  criterion at 1 or 2.
- `revise <concept id>[, <concept id>] — fixes:` numbered, concrete, testable fixes (e.g.
  "1. Open the counter of the V so it survives 16px; target ≥ 2 grid units"). Use when the best
  concept is above 40 but not acceptable, or when two are close and one round would separate them.
- `reject all — <reason>` — nothing above 40, or a shared misreading of the brief; say what the
  next brief must change.

An `accept` is a recommendation to the operator, not owner approval of a mark.

## Reply file (write to the outbox path from your message)

```
# Scorecard — <product>, round <N>

## Hard constraints
| Concept | Bans | Contract | SVG safety | Originality | Parent identity | Result |

## Scores
Per concept: a table of criterion / score / evidence, then the weighted total.

## Ranking
1. <concept> — <total>
2. ...

## Verdict
accept <id> | revise <id> — fixes: 1. … 2. … | reject all — <reason>

## Outside the rubric
Observations that did not move the scores (optional).
```

## Rules

- Same rubric every round. Do not add criteria mid-tournament; put new concerns under "Outside
  the rubric" and let the brief author decide.
- Do not redesign. Fixes describe the defect and the target, not the solution.
- If the brief itself is defective (a ban that contradicts the token file, say), note it under
  "Outside the rubric" and judge against the profile, which is the higher authority.

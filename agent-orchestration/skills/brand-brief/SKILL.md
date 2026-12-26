---
name: brand-brief
description: Write a creative brief for a ByteDesk product mark, wordmark, or identity set from the product's own design profile — accent, bans, register, and positioning quoted verbatim — in the brand.brief.v1 contract that designer agents and the brand-judge rubric consume. Use when starting a logo or identity round, when a conductor needs to brief designers, or when an existing brief is vague.
user-invokable: true
argument-hint: "<app-slug> [--concepts 3] [--out <path>]"
---

# Brand brief (contract `brand.brief.v1`)

A logo agent is only as good as its brief. This skill writes one from the design-system
repository, so the brief cannot drift from the profile. Every path below is relative to the root of
a `ByteDeskAI/design-system` checkout. If a path is missing, say so in the brief; do not guess what
it held.

## Settled parent identity

These are approved. A brief states them as constraints and never reopens them:

- The ByteDesk parent logo is the **ByteDeskAI Signature**: Pilot's helmet with the lit B medallion
  beside the ByteDeskAI wordmark. Use it where there is room.
- **Pilot's head** alone is the small mark, for app icons, favicons, menu bars and other small spaces.
- The **woven B is retired**, and so are the earlier interlocking and other B-shaped marks. They stay
  in the repository as history only.
- Pilot belongs to the parent. A product keeps its own mark and does not borrow Pilot, the helmet or
  the medallion.
- Nobody recolors, traces, redraws or crops either parent mark.

If the checkout you read still calls a woven or "Weave" B the parent mark, it predates this decision.
Follow the list above and note the mismatch in the brief.

## Sources to read, in order

1. `foundation/DESIGN.md` — the shared foundation. Read Product identity (§3), ByteDesk visual
   language (§4, including Product personality), Accessible by default (§5), Asset integrity (§7)
   and Generated art (§10).
2. `apps/<slug>/DESIGN.md` — the product's stance, color, typography and material rules, and its
   **Do's and Don'ts**. The Don'ts are the bans. Quote them verbatim; do not paraphrase.
3. `apps/<slug>/PRODUCT.md` — register, audience, positioning and anti-references. If it is absent,
   say so and use the product line from the profile's Overview.
4. `apps/<slug>/app.json` — the accent (`mode`, `value`, `light`), the `motif`, and any candidate
   `icon` idea. A candidate is not an approved mark. When the mode is `inherits`, follow the app it
   names; when it is `family`, resolve the token it names in `foundation/tokens.json`.
5. `foundation/tokens.json` — ink, ground and brand values. Brand orange is `color.brand.orange`
   `#FF6800`, a restrained identity spark. It is the accent only for apps that inherit from
   `platform`.
6. `apps/<slug>/brand/` and `catalog.json` — the identity that already exists, so the brief says
   whether this round replaces it, extends it, or must sit beside it.
7. `apps/REGISTRY.md` — new creative assets need the app's row to be `registered` and `ready`. If it
   is not, write the brief, then stop and tell the operator before it goes to a designer.

## Choose what the scope covers

- **product** — one app's profile, as above.
- **family** — every `registered` row in `apps/REGISTRY.md`. Ask for one construction system and
  quote each app's accent and motif from its `app.json`.
- **master** — the parent identity, which is settled. Write this brief only when the operator has
  said that the owner wants to replace the Signature. Quote that request in the brief. Otherwise stop
  and point to the approved files under the parent record in `catalog.json`.

## Write the brief with exactly these headings

```
# Brief — <Product> identity, round <N>

## Product
One paragraph: what it is, who uses it, the register from PRODUCT.md, its motif, and three
adjectives with their opposites ("confident, not loud").

## Deliverables
- <K> concepts, each from a different strategy: lettermark, abstract mark, pictorial mark
  (override only if the brief author has a reason and states it).
- Per concept: primary mark SVG; single-color SVG; reverse SVG for the dark ground
  (`color.bg.base`); a 16px and 32px render check (PNG, or "not rendered" if no renderer exists).
- Optional wordmark lockup: IBM Plex Sans, converted to outlines, unless the profile names a
  different approved wordmark.

## Constraints (verbatim, each with its source path)
- Accent: mode <mode>, <value> on dark and <light> on light, from `apps/<slug>/app.json`. In
  interfaces it resolves through `--bd-accent` with `data-bd-product="<slug>"`. If the mode is
  `none` or `undecided`, say so and do not invent a color.
- Brand orange: <the profile's or the foundation's rule>.
- Material: <what the foundation and the profile say about marks and black glass>.
- Typography: <profile line>.
- Bans: <the profile's Don'ts, quoted exactly>.
- Parent identity: the parent uses the ByteDeskAI Signature and Pilot's head. The woven B is
  retired. This product borrows none of them.
- Asset integrity: original vector artwork that meets the SVG rules in the brand-concept skill.

## Output contract (`brand.concepts.v1`)
The reply contains, per concept: Concept <n> — <name> / Strategy / Files / Rationale (3–5
sentences: idea, fit, what it avoids, weakest point) / Render check / SVG check. Files live
under artifacts/<agent-id>/<message-id>/concept-<n>/ in the run directory.

## How it will be judged
Named rubric: brand-judge. Hard constraints first (bans, contract), then scored criteria.

## Deadline
<stage timeout from the run>
```

## Rules

- Never describe a solution ("a shield with a keyhole"); describe the problem and constraints.
- Every constraint has a source you can point to. If you cannot find one, it is not a constraint;
  move it to a "Preferences" line and label it.
- One brief per round, saved to the path the caller gives (default
  `$AO_RUN_DIR/artifacts/conductor/brief-round<N>.md`). Competing designers receive the same file.
- A revision brief is the previous brief plus a "## Revision notes" section quoting the judge's
  numbered fixes; nothing else changes.

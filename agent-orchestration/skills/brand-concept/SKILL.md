---
name: brand-concept
description: Produce logo and identity concepts for a ByteDesk product from a brand.brief.v1 brief — original SVG marks in the required variants, self-rendered at small sizes, checked against the design-system repository's SVG rules, each with a scoreable rationale — in the brand.concepts.v1 reply contract. Use when a designer agent receives a brief, or when a human wants concepts drawn to the design system's rules.
user-invokable: true
argument-hint: "<brief.md> [--out <dir>]"
---

# Brand concepts (reply contract `brand.concepts.v1`)

## Before drawing

1. Read the brief completely, then every path it references (profile, `app.json`, tokens, existing
   assets).
2. Write down, for yourself, the bans list and the accent. Every concept is checked against them
   before it is submitted.
3. Choose one strategy per concept as the brief lists them. If two concepts converge on the same
   idea while you work, discard one and start a different strategy.

## Construction rules

- Draw on a 24-unit or 32-unit grid; `viewBox="0 0 <n> <n>"`; no transforms on the root; paths
  only where possible (convert text to outlines — a wordmark must not depend on an installed
  font).
- Stroke widths and counters must survive 16px: at that size a stroke thinner than 1/16 of the
  viewBox disappears. Test it; do not assume.
- Color: the product accent from the brief for the primary mark; the ink that reads on each ground
  for the others. In `foundation/tokens.json` that is `theme.light.ink-primary` on light and
  `color.text.primary` on dark. Write the literal hex (an SVG used as a favicon cannot resolve CSS
  variables) and name the token in a comment. No pure black or white.
- Material: follow the brief. The foundation wants dimensional black-glass marks, so the primary mark
  may use gradients to model form. The silhouette must still work with none of it: `mark-mono.svg` is
  flat, and it is the test.
- Avoid filters, blur and drop shadows. Small-size and icon renderers treat them differently.
- Clear space is built into the artboard: the mark occupies at most 80% of the viewBox.
- Originality: nothing traced, nothing that reads as another product's mark or a known mascot. A
  product mark never borrows the parent's Pilot, helmet, B medallion or ByteDeskAI Signature. The
  woven B is retired; do not revive it.

## Files per concept

```
artifacts/<agent-id>/<message-id>/concept-<n>/
  mark.svg              primary, in accent color
  mark-mono.svg         single color, for light ground
  mark-reverse.svg      for dark ground
  mark-16.png           optional render checks (or "not rendered" in the reply)
  mark-32.png
```

Render with whatever is available (`rsvg-convert`, `inkscape`, ImageMagick, a headless browser, or
a Node canvas). Look at the PNGs. If none is available, say "not rendered" in the reply; do not
claim a check you did not do.

## Check the SVGs

`npm run validate` in the design-system checkout only inspects files already filed in that
repository, so it does not see your run artifacts. Check each SVG against the rules it will meet
there, and report each result:

- it has a `viewBox`;
- no `<image>` element and no base64 data: a PNG wrapped in an SVG is not a vector mark;
- no `<script>`, `<foreignObject>`, event-handler attribute or `javascript:` URL;
- no external `href` or `src`;
- literal hex colors only: no `currentColor`, no `var(--…)`;
- no opaque white or black background rectangle;
- 10 MiB or smaller.

## Reply file (write to the outbox path from your message)

```
# Concepts — <product>, round <N>, <agent-id>

## Concept 1 — <name>
### Strategy
lettermark | abstract mark | pictorial mark | other (say what)
### Files
- <absolute path>/mark.svg
- ...
### Rationale
3–5 sentences: the idea; why it fits the brief's product and register; what it deliberately
avoids from the bans; its weakest point.
### Render check
16px: legible / marginal / fails — one sentence of what you saw. 32px: same.
### SVG check
Each rule above: pass or fail, per file.

## Concept 2 — ...
## Concept 3 — ...

## Notes for the judge
Anything the judge should know: an ambiguity in the brief and how you resolved it, a tool you
lacked, a constraint you found impossible and why.
```

## Deliverable sets (reply contract `brand.deliverables.v1`)

When a message asks for deliverables from an accepted mark, produce exactly the set it lists,
under `artifacts/designer/final/`, and nothing it did not ask for:

| Deliverable | Files | Rules |
|---|---|---|
| `mark` | `mark.svg`, `mark-mono.svg`, `mark-reverse.svg`, `mark-16.png`, `mark-32.png` | The accepted concept unchanged |
| `lockup` | `lockup-horizontal.svg`, `lockup-horizontal-reverse.svg` | Product name in IBM Plex Sans, or the profile's approved wordmark; text converted to outlines; clear space ≥ ¼ mark width |
| `favicon` | `favicon.svg`, `favicon-16.png`, `favicon-32.png`, `favicon-48.png`, `favicon.ico` | Simplify counters if the 16px check fails; note what was simplified |
| `app-icons` | `icon-64.png` … `icon-1024.png` | Mark centered on the product accent, 20% padding, squircle mask |
| `social` | `avatar-1024.png`, `banner-1200x630.png` | Mark on `color.bg.base`; no taglines |

These are for a product's own mark. The parent's logo files already exist: do not generate a new
lockup, favicon or icon set for the ByteDeskAI Signature or Pilot's head.

Reply headings: `## Deliverables` (one line per file with its path), `## Checks` (sizes rendered
and looked at, SVG check), `## Notes` (any simplification or substitution and why).

## Revision rounds

When the message is a revision, keep the concept and apply exactly the numbered fixes. Report
each fix under a "### Fixes applied" heading with what changed. Do not add new concepts unless
the message asks.

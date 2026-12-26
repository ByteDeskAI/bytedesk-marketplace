---
name: brand-explore
description: Explore visual directions for a ByteDesk mark with an image-generation model before any vectoring — a fixed number of directions, two images each, a contact sheet with one paragraph per direction — in the brand.directions.v1 reply contract. Images are mood references for a human to choose from, never deliverables and never traced. Use at the start of a logo run or when a brief needs visual options before committing.
user-invokable: true
argument-hint: "<brief.md> --directions 4 --image-skill deepinfra|gpt-image-2"
---

# Brand exploration (reply contract `brand.directions.v1`)

The point of this stage is to give the operator something to choose between before anyone draws
a vector. Generated images are evidence of a direction, not candidates for the mark.

## Inputs

- The brief (`brand.brief.v1`): product, register, adjectives, motif, accent, material rules, bans.
- The image-generation skill named in the brief or your bootstrap (`deepinfra` or `gpt-image-2`).
  Read that skill first; use its documented way to generate and save files. If your bootstrap lists
  it as not found, say so in your reply and stop. Do not switch to another tool on your own.
- `directions` (default 4) and images per direction (2).

## Define the directions

Write the directions before generating anything. Each is a different **strategy**, not a
different color: for example lettermark, abstract geometric mark, pictorial metaphor from the
product's job, monogram or negative space. For scope=family, each direction is a construction
system that could stretch across every registered product. For scope=master, each is an
organization-level symbol independent of any product, and the brief must quote the owner's request
to replace the approved Signature.

For each direction write one paragraph: the idea, why it fits the brief's motif and adjectives,
and which ban it must be careful about.

No product direction may borrow the parent identity: Pilot, the helmet, the lit B medallion, or the
ByteDeskAI Signature. The woven B is retired, so no direction revives it or another B-shaped mark.

## Generate

Two prompts per direction. Each prompt states: a single logo mark, centered on a plain background,
no lettering, no mockup, no interface; the accent hex from the brief; the material the brief quotes
(the ByteDesk foundation asks for dimensional black glass, so do not default to flat shapes); and
the direction's idea. Never name another company, product or artist. Save as
`artifacts/designer/<message-id>/directions/<n>/image-<k>.png`.

## Contact sheet

Write `artifacts/designer/<message-id>/CONTACT-SHEET.md`:

```
# Directions — <scope/product>, <message-id>
Concept exploration only. Not approved artwork.

## Direction 1 — <name>
Strategy: ...
Paragraph: ...
Images: <path>, <path>
Risk against bans: ...

## Direction 2 — ...
```

If the tooling can, also assemble a single grid image `CONTACT-SHEET.png` (ImageMagick `montage`
or a small Python/PIL script) so the operator can glance at all directions at once.

## Reply file (write to the outbox path from your message)

```
# Directions — <scope/product>, round <N>, designer

## Directions
<the contact sheet content or its path>

## Recommendation
Which direction you would vector and why, in three sentences. The operator decides.

## Notes
Tool used, model, anything that failed, prompts saved at <path>.
```

## Rules

- Never trace, auto-vectorize, or embed a generated image in a concept. The concepts stage draws
  original geometry informed by the chosen direction.
- Never read a color value off a generated image. The accent comes from the brief.
- No text in generated images; wordmarks are set and outlined later.
- Keep prompts and outputs in the run's artifacts; they are part of the decision trail.

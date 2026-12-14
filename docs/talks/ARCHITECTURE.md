# Talks architecture

The talks section is a Next.js route group beside the existing blog. Blog posts stay in Contentlayer and MDX. A talk is a typed publication, because the essay and the slides have to render the same mathematics without keeping two copies of it.

## Routes

- `/talks` is the index.
- `/talks/[slug]` is the essay.
- `/talks/[slug]/present` is the talk. `?view=presenter` opens the notes window.
- Presentation pages send `noindex`. They are not in the sitemap.

## One source

`Publication` in `lib/talks/types.ts` holds acts, chapters, essay blocks, slides, and references. A chapter’s essay can be longer than its slides. A slide stores speaker notes and sparse blocks. Both sides point at an experiment by id (`orbit`, `least-squares`, and the rest). `BlockView` is the only renderer. Mathematical functions live in `lib/talks/math` and do not import React.

Adding a publication means a new module under `lib/talks/publications/`, registered in `lib/talks/registry.ts`. Do not add placeholder publications.

## Presentation

The deck is a small reducer in `lib/talks/presentation.ts`: next and previous walk reveal beats before changing slides. Keyboard handling ignores events whose target is inside a control or `[data-experiment]`, so a slider keeps the arrow keys. Reveal.js is not used. The interactive figures are ordinary React components, and a slide framework would have to get out of their way.

The presenter window syncs slide index and the timer over a `BroadcastChannel`. It does not mirror experiment state. Look at the projector for the live figure.

## Dependencies

KaTeX renders equations, including MathML. Vitest runs the math and publication tests. The site already had React, Next.js, and Tailwind. No D3, Three.js, or Reveal.js.

## Trade-offs

- Embeddings and next-token logits are constructed and labeled. Similarity and sampling are computed.
- ImageNet 2012 figures are shown as “about 15.3%” and “about 26.2%” top-5 error until the exact leaderboard rounding is locked.
- Historical photographs are omitted. A clean license was not vendored with the assets.
- There is no service worker. Once the presentation route has loaded, its text, math, and figures are in the page bundle and do not call an API. Fonts are self-hosted by `next/font`.
- The talks palette is scoped to `.talks` and does not restyle the rest of the site.

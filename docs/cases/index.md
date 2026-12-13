---
title: Cases
description: Complete, runnable cases. Includes full code and dependencies that can be reused.
prev: false
next: false
---

# Cases

<p class="fl-page-lede">
  Four categories, one question at a time.
</p>

<CategoryCard
  number="01"
  title="UI & Styling"
  description="Layout, type, color, motion, and the visual systems behind them."
  link="/cases/ui-styling/"
/>

<CategoryCard
  number="02"
  title="Components & Interaction"
  description="Forms, overlays, drag, and components with real interaction."
  link="/cases/components/"
/>

<CategoryCard
  number="03"
  title="Application & Platform"
  description="Requests, auth, i18n, browser APIs, and the wiring that makes an app work."
  link="/cases/application-platform/"
/>

<CategoryCard
  number="04"
  title="Performance"
  description="Rendering, loading, and the trade-offs that show up in numbers."
  link="/cases/performance/"
/>

## Adding a case

1. Pick a category: `ui-styling`, `components`, `application-platform`, or `performance`.
2. Create `docs/cases/<category>/<slug>/index.md` and put the demo in `Demo.vue` beside it.
3. Write the case in four sections: Problem, Demo, Implementation Notes, Verification is recommended.
4. Create `docs/zh/cases/<category>/<slug>/index.md`; reuse the English `Demo.vue`.
5. Replace that category's empty state with a link to the new case, and register it in both sidebars in `config.ts`.
6. Run `pnpm check && pnpm docs:build`.

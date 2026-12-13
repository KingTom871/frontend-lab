# Frontend Lab

English | [简体中文](README.zh-CN.md)

The site is built with VitePress and intended for GitHub Pages.

## Quick start

```bash
git clone https://github.com/KingTom871/frontend-lab.git
cd frontend-lab
```

```bash
pnpm install
pnpm docs:dev
```

The production base path is `/frontend-lab/`. Build and preview with:

```bash
pnpm docs:build
pnpm docs:preview
```

## Commands

```bash
pnpm lint          # ESLint
pnpm typecheck     # vue-tsc type check
pnpm format:check  # check Prettier only, no writes
pnpm format        # rewrite files with Prettier
pnpm check         # format + lint + type check
```

Formatting and linting are separate: Prettier owns layout, ESLint owns
correctness. Do not add `eslint-plugin-prettier`.

## Project layout

```text
docs/                    # site content; the only published part
  cases/                 # four category homes
  snippets/              # snippets
  notes/                 # notes
  about/                 # about
  zh/                    # Chinese mirror with the same paths as English
  .vitepress/            # config, theme, shared components
    theme/
      styles/            # vp.css, fl.css
      components/        # custom components
```

## Custom design system

```ts
import './styles/fl.css'
import './styles/vp.css'
```

`fl.css` holds tokens and custom styles; `vp.css` holds VitePress variables and
default-theme overrides. Do not import them from individual pages. Markdown
pages and ordinary Vue components inherit the styles automatically.

### Tokens

Tokens live in `styles/fl.css`; dark mode overrides them under `.dark`. When
writing styles, use tokens first instead of repeating hex values.

| Token                 | Light     | Use                                      |
| --------------------- | --------- | ---------------------------------------- |
| `--fl-bg`             | `#f7f5f0` | Page background                          |
| `--fl-surface`        | `#fffdf8` | Cards and raised surfaces                |
| `--fl-ink`            | `#1c1917` | Primary text                             |
| `--fl-muted`          | `#6b6560` | Secondary text                           |
| `--fl-line`           | `#e3ddd3` | Dividers and borders                     |
| `--fl-accent`         | `#4338ca` | Links, emphasis, active states           |
| `--fl-accent-soft`    | —         | Tinted hover and note backgrounds        |
| `--fl-radius`         | `14px`    | Cards and content surfaces               |
| `--fl-terminal-bg`    | `#161513` | Terminal background (intentionally dark) |
| `--fl-terminal-line`  | `#35312b` | Terminal border                          |
| `--fl-terminal-ink`   | `#f5f2ea` | Terminal text                            |
| `--fl-terminal-muted` | `#a8a29a` | Terminal secondary text                  |

Example:

```css
.my-panel {
  padding: 20px;
  border: 1px solid var(--fl-line);
  border-radius: var(--fl-radius);
  background: var(--fl-surface);
  color: var(--fl-ink);
}
```

VitePress adds `.dark` to the root element when dark mode is active. If only the
colors change, you do not need a separate dark stylesheet; consider one only
when the structure is genuinely different.

### Content classes

These are global classes and can be used directly in Markdown:

- `.fl-page-lede` — the introductory paragraph at the top of a page.
- `.fl-topic-list` / `.fl-topic` — a compact list.

```html
<p class="fl-page-lede">What this page is for.</p>

<div class="fl-topic-list">
  <div class="fl-topic">
    <strong>CSS</strong>
    <span>Cascade, layout, and rendering.</span>
    <em>Planned</em>
  </div>
</div>
```



### Components

**`HomePage`** is used only by `docs/index.md` and `docs/zh/index.md`. Those pages
need `layout: page`, `sidebar: false`, and `aside: false`. The component has no
props; it reads the active locale through `useData()`.

**`CategoryCard`** is registered globally and can be used directly in Markdown.
`link` is a site-relative path; the component calls `withBase()` internally.

```md
<CategoryCard
  number="01"
  title="UI & Styling"
  description="Layout, type, color, motion, and the systems behind them."
  link="/cases/ui-styling/"
/>
```

**`HeroTerminal`** belongs only to `HomePage`. It has no public props and is not
globally registered. Do not use it as a general-purpose terminal component.

### Home-only classes

`fl-hero`, `fl-terminal*`, `fl-button`, `fl-feature-card`, `fl-direction`,
`fl-grid`, and `fl-home` are coupled to the homepage layout. They are not a
general-purpose UI kit; do not reuse them in documentation pages unless you are
deliberately reproducing that layout.

### Rules of thumb

- Custom classes use the `fl-` prefix; `.vp-*` is the VitePress namespace.
- Global CSS is only for styles shared by multiple pages. A single Case uses
  scoped styles in its own `Demo.vue`.
- Prefer VitePress containers (`::: info`, `::: tip`, `::: warning`) for notes
  and empty states; a visual block is not a replacement for semantic markup.
- Check both light and dark themes, and both 1440px and 390px widths.

## Adding content

A category home is not a Case. When the first real experiment exists, create
`index.md` and `Demo.vue` under `docs/cases/<category>/<slug>/`, add the Chinese
mirror under `docs/zh/...`, then link it from the category home and the sidebar.
Until then, keep the empty state.

There is no CMS, database, content loader, or generated index. Manual indexes are
intentional at this size. Reconsider only when a category has enough entries that
keeping the list in sync becomes a real burden.

## License

See [package.json](package.json).

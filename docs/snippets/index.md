---
title: Snippets
description: Snippets that can be copied and pasted.
prev: false
next: false
---

# Snippets

::: info
No snippets yet.
:::

## Adding a snippet

1. Create `docs/snippets/<topic>.md` and its mirror at `docs/zh/snippets/<topic>.md`.
2. Use four sections: Problem, Code, Usage, Caveats.
3. Link it from this index and from both sidebars in `config.ts`.

```typescript
const enSidebar = {
  ...
  '/snippets/': [
    {
      text: 'Snippets',
      items: [
        { text: 'Overview', link: '/snippets/' },
        { text: '<topic>', link: '/snippets/<topic>' } // [!code ++]
      ]
    }
  ],
}
```

```typescript
const zhSidebar = {
  ...
  '/zh/snippets/': [
    {
      text: '片段',
      items: [
        { text: '概览', link: '/zh/snippets/' }
        { text: '<topic>', link: '/snippets/<topic>' } // [!code ++]
      ]
    }
  ]
}
```

4. Run `pnpm check && pnpm docs:build`.

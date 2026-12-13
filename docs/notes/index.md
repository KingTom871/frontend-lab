---
title: Notes
description: Development experience and daily records.
prev: false
next: false
---

# Notes

::: info
No notes yet.
:::

## Adding a note

1. Create `docs/notes/<topic>.md` and its mirror at `docs/zh/notes/<topic>.md`.
2. Link it from this index and from both sidebars in `config.ts`.

```typescript
const enSidebar = {
  ...
  '/notes/': [
    {
      text: 'Notes',
      items: [
        { text: 'Overview', link: '/notes/' },
        { text: '<topic>', link: '/notes/<topic>' } // [!code ++]
      ]
    }
  ]
}
```

```typescript
const zhSidebar = {
  ...
  '/zh/notes/': [
    {
      text: '笔记',
      items: [
        { text: '概览', link: '/zh/notes/' },
        { text: '<topic>', link: '/zh/notes/<topic>' } // [!code ++]
      ]
    }
  ]
}
```

3. Run `pnpm check && pnpm docs:build`.

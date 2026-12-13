---
title: 代码片段
description: 短小、独立、可以复制。
prev: false
next: false
---

# 代码片段
::: info 信息
暂无内容。
:::
## 添加代码片段

1. 建 `docs/snippets/<topic>.md`，并建中文镜像 `docs/zh/snippets/<topic>.md`。
2. 按 Problem、Code、Usage、Caveats 四节来写。
3. 在这个索引页和 `config.ts` 的中英侧边栏里加链接。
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
4. 运行 `pnpm check && pnpm docs:build`。
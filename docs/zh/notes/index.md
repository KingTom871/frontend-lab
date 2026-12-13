---
title: 笔记
description: 开发经验，日常记录。
prev: false
next: false
---

# 笔记
::: info 信息
暂无内容。
:::

## 添加笔记

1. 建 `docs/notes/<topic>.md`，并建中文镜像 `docs/zh/notes/<topic>.md`。
2. 在这个索引页和 `config.ts` 的中英侧边栏里加链接。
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
3. 运行 `pnpm check && pnpm docs:build`。
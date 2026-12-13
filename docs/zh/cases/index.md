---
title: 案例
description: 完整、可运行的案例。包含完整的代码和需要引入的依赖，可以直接复用。
prev: false
next: false
---

# 案例

<p class="fl-page-lede">
  四个分类，一次聚焦一个主题。
</p>

<CategoryCard
  number="01"
  title="界面与样式"
  description="布局、排版、色彩、动效，以及支撑它们的视觉系统。"
  link="/zh/cases/ui-styling/"
/>

<CategoryCard
  number="02"
  title="组件与交互"
  description="表单、弹层、拖拽，以及带真实交互的组件。"
  link="/zh/cases/components/"
/>

<CategoryCard
  number="03"
  title="应用与平台"
  description="请求、认证、国际化、浏览器 API，以及让应用跑起来的连接。"
  link="/zh/cases/application-platform/"
/>

<CategoryCard
  number="04"
  title="性能"
  description="渲染、加载，以及最终体现在数字上的取舍。"
  link="/zh/cases/performance/"
/>

## 添加案例

1. 先选分类：`ui-styling`、`components`、`application-platform` 或 `performance`。
2. 建 `docs/cases/<category>/<slug>/index.md`，在同目录放 `Demo.vue`。
3. 建议用 Problem、Demo、Implementation Notes、Verification 四节来写。
4. 建 `docs/zh/cases/<category>/<slug>/index.md`，复用英文 `Demo.vue`。
5. 把对应分类首页的空状态换成新案例链接，并在 `config.ts` 的中英侧边栏注册。
6. 运行 `pnpm check && pnpm docs:build`。

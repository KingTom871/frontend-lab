# Frontend Lab 接手文档

> 面向接手这个仓库的人。目标不是解释每一行代码，而是让你知道：东西在哪、为什么这样放、改哪里不会把壳弄坏。
>
> 最后更新：2026-12-12  
> 内容架构决策：`plan/frontend-lab-content-plan.md`

## 1. 一句话理解

Frontend Lab 是一个用 VitePress 搭的个人前端实验室：用可运行的 Case 验证一个具体问题，用 Snippet 保存短小可复制的解法，用 Note 解释值得长期记住的机制。

它刻意**不是**：

- 技术博客：没有按时间流水的文章。
- 教程站：不追求从零讲到全。
- 组件库：没有对外发布的组件 API。
- Dashboard：首页不是数据面板。
- 大型工程模板：没有 CMS、数据库、内容加载器、状态管理或复杂插件体系。

**当前状态：壳已经完成，内容还是空的。** 5 个一级导航、4 个 Case 分类首页、双语首页、空状态和基础主题已就位；没有 Case 详情页、Snippet 条目或 Note 条目。空状态是刻意保留的，不是构建错误。

## 2. 运行与检查

```bash
pnpm install
pnpm docs:dev       # 本地开发
pnpm docs:build     # 生成 docs/.vitepress/dist
pnpm docs:preview   # 预览构建结果
pnpm check          # Prettier 格式检查 + ESLint + vue-tsc 类型检查
pnpm lint           # 只跑 ESLint
pnpm format         # 用 Prettier 改写文件
```

- 生产 base 是 `/frontend-lab/`，定义在 `docs/.vitepress/config.ts`。
- 构建产物在 `docs/.vitepress/dist/`，这个目录被 `.gitignore` 忽略。
- 仓库声明使用 `pnpm@12.28.0`，Node 要求 `>=20.19.0`（由 ESLint 10 决定）。VitePress 1.6 本身支持更低的 Node，但不要据此降级。
- Windows PowerShell 如果提示 `pnpm.ps1 cannot be loaded`，用 `pnpm.cmd docs:dev` / `pnpm.cmd docs:build`。
- 目前没有 GitHub Actions、部署脚本或 CI；GitHub Pages 需要另行配置。发布时把 `docs/.vitepress/dist/` 作为静态站点根目录。

如果仓库改名，需要同步改：

1. `config.ts` 里的 `base`。
2. `config.ts` 里 favicon 的 `href`（当前硬编码 `/frontend-lab/favicon.svg`）。
3. GitHub 相关链接和 README 里的仓库地址。

### 代码规范

- `eslint.config.js` 使用 flat config：`@eslint/js` + `typescript-eslint` + `eslint-plugin-vue` 的 `flat/recommended`，最后用 `eslint-config-prettier` 关掉与格式化冲突的规则。
- Prettier 只负责格式，ESLint 只负责正确性与约定；不要引入 `eslint-plugin-prettier`。
- 当前格式：单引号、无分号、无尾逗号、100 列、2 空格、LF。
- `vue` 是直接的 `devDependency`，不是只靠 VitePress 的传递依赖；这样 Volar / `vue-tsc` 才能解析 `import { computed } from 'vue'`。
- `tsconfig.json` 覆盖 `docs/**/*.ts` 和 `docs/**/*.vue`；`docs/env.d.ts` 提供 VitePress client 类型和 `.vue` 模块声明。
- `pnpm check` 包含 `vue-tsc --noEmit`；单独运行用 `pnpm typecheck`。
- `vue/multi-word-component-names` 被关闭，因为未来案例里的 `Demo.vue` 是单文件组件；不要因此把页面组件都命名成 `Index.vue`。
- `@typescript-eslint/no-explicit-any` 是 warning 而不是 error，给实验代码留余地；核心工具函数仍应补具体类型。

## 3. 目录地图

```text
frontend-lab/
├─ docs/                         # 唯一会被构建、发布的目录
│  ├─ index.md                   # 英文首页，layout: page
│  ├─ env.d.ts                   # VitePress client 类型 + .vue 模块声明
│  ├─ zh/
│  │  └─ index.md                # 中文首页，复用同一个 HomePage
│  ├─ .vitepress/
│  │  ├─ config.ts               # base、nav、sidebar、locales、search
│  │  └─ theme/
│  │     ├─ index.ts             # 扩展默认主题，注册全局组件
│  │     ├─ styles/              # 两个全局样式入口
│  │     │  ├─ fl.css            # token、Hero、终端、卡片、内容块
│  │     │  └─ vp.css            # VitePress 变量、导航/Markdown 覆盖
│  │     └─ components/          # 3 个自定义组件
│  ├─ cases/                     # 4 个分类首页，没有 Case 详情页
│  │  ├─ index.md                # 分类总览，4 个 CategoryCard
│  │  ├─ ui-styling/index.md
│  │  ├─ components/index.md
│  │  ├─ application-platform/index.md
│  │  └─ performance/index.md
│  ├─ snippets/index.md          # 空状态 + planned topics
│  ├─ notes/index.md             # 空状态 + planned topics
│  ├─ about/index.md             # 定位、原则、状态、维护方式
│  └─ public/                    # favicon、logo、未被引用的 icons/
├─ plan/                         # 决策记录，不参与构建
├─ .preview/                     # 本地截图/验证脚本，被 gitignore
├─ HANDOVER.md                   # 本文件
├─ README.md                     # 英文说明 + 设计系统用法
├─ README.zh-CN.md               # 中文说明 + 设计系统用法
├─ package.json
├─ tsconfig.json                 # vue-tsc / Volar 的项目配置
├─ pnpm-lock.yaml
├─ pnpm-workspace.yaml           # 已批准 esbuild build script
├─ eslint.config.js
├─ .prettierrc.json
├─ .prettierignore
├─ .editorconfig
└─ .gitignore
```

### 每个目录的职责

| 路径                                | 职责                              | 不要放什么                |
| ----------------------------------- | --------------------------------- | ------------------------- |
| `docs/`                             | 站点内容与主题代码，唯一发布源    | 草稿、临时截图、内部笔记  |
| `docs/.vitepress/`                  | 站点配置和主题实现                | 普通文章内容              |
| `docs/.vitepress/theme/components/` | 可复用的页面/内容组件             | 一次性 Demo（放案例目录） |
| `docs/cases/<category>/`            | 分类首页和未来的案例目录          | 多个不相关实验            |
| `docs/snippets/`                    | 短小、可复制的解法                | 需要 Demo 的完整实验      |
| `docs/notes/`                       | 原理、机制、方案对比              | 学习日记、链接收藏        |
| `docs/zh/`                          | 英文站点的中文镜像，slug 保持一致 | 独立的一套结构            |
| `docs/public/`                      | 原样复制到站点根目录的静态资源    | 需要被 Vite 处理的模块    |
| `plan/`                             | 内容架构、首批案例等决策记录      | 会被站点 import 的代码    |
| `.preview/`                         | 本地视觉检查产物                  | 需要提交的源码            |

`docs/.vitepress/cache/` 和 `dist/` 是生成物，不要手改。

## 4. 运行时结构

```text
Markdown 页面
  ├─ docs/index.md / docs/zh/index.md
  │    └─ layout: page → 挂载 HomePage
  └─ 其余页面
       └─ VitePress 默认 doc layout
            ├─ nav / sidebar / search / dark toggle
            └─ Markdown 正文里的 Vue 组件

config.ts
  ├─ base / cleanUrls
  ├─ 英文与中文 nav / sidebar / locales
  └─ local search + GitHub link

theme/index.ts
  ├─ extends DefaultTheme
  ├─ 全局注册 CategoryCard
  └─ 按 fl → vp 顺序引入 styles/
```

关键点：

- 没有 Vue Router、Pinia、Vue I18n、CMS 或内容加载器。路由由 VitePress 根据 `docs/` 文件树生成。
- 首页不是 VitePress 的 `layout: home`，而是 `layout: page` + 自定义 `HomePage.vue`。这样首页可以完全脱离文档布局，但仍然复用 VitePress 的导航、主题和构建。
- 中英文不是运行时翻译，而是两套 Markdown + 同一套组件。组件通过 `useData().lang` 判断当前语言。
- 分类索引、首页板块和侧边栏都是**手写**的，没有自动生成。当前规模下这是刻意选择。

## 5. 组件清单

### 5.1 全局注册的组件

在 `docs/.vitepress/theme/index.ts` 中注册，Markdown 里可以直接写标签，不需要 import。

| 组件           | 路径                                | 用在哪                                          | 作用                           |
| -------------- | ----------------------------------- | ----------------------------------------------- | ------------------------------ |
| `CategoryCard` | `theme/components/CategoryCard.vue` | `docs/cases/index.md`、`docs/zh/cases/index.md` | 分类行：编号、标题、描述、箭头 |

#### `CategoryCard`

Props：`number`、`title`、`description`、`link`，全部是 string。

- 只用于 Cases 总览，不读取 frontmatter。
- 内部用 `withBase(link)`，所以传站点根路径即可（如 `/cases/ui-styling/`）。
- 视觉上是一行分隔线，不是独立卡片；hover 时整行轻微缩进并出现 accent 底色。
- 样式是 scoped，但依赖全局 `--fl-*` token。

### 5.2 页面级组件

| 组件           | 路径                                | 用在哪                              | 作用                                |
| -------------- | ----------------------------------- | ----------------------------------- | ----------------------------------- |
| `HomePage`     | `theme/components/HomePage.vue`     | `docs/index.md`、`docs/zh/index.md` | 首页 Hero、三个板块、四个方向、页脚 |
| `HeroTerminal` | `theme/components/HeroTerminal.vue` | 仅 `HomePage.vue`                   | 首页右侧的打字/删除循环终端         |

#### `HomePage`

- 没有 props；所有文案由 `copy` computed 根据 `lang` 返回英文或中文。
- `prefix` 在中文下是 `/zh`，`href()` 统一拼 `withBase(prefix + path)`。
- `sections` 是 Cases / Snippets / Notes 三个板块的硬编码数组；`directions` 是 4 个分类的硬编码数组。新增/替换板块时必须改这里。
- 首页有三个区块：Hero、`Three sections`、`Four directions`，没有精选案例、统计数字或 Dashboard 卡片。
- 页脚只放 GitHub 链接；版权和构建信息由 VitePress 全局 footer 负责。

#### `HeroTerminal`

- 纯展示组件，不接收 props；命令列表写在组件顶部的 `lines` 数组里。
- 四条命令：`pnpm docs:dev`、`pnpm docs:build`、`git commit -m "record decision"`、`pnpm docs:preview`，每条带一条 output。
- 状态机：逐字输入 → 显示 output → 停留 1.6s → 隐藏 output → 逐字删除 → 下一条 → 420ms 后继续。
- 输入延迟按字符变化：空白/连字符 70ms，其余 `38 + charCode % 32` ms；删除 18ms/字符。
- `prefers-reduced-motion: reduce` 下不启动循环，直接显示第一条命令和 output。
- 整个终端内部 `aria-hidden="true"`，外层 `role="img"` 并提供本地化 `aria-label`。

### 5.3 已删除的组件

`CaseCard`、`CaseMeta`、`PlaceholderDemo` 已经从壳里删除。原因：当前没有任何真实 Case，保留空卡片、空元数据和假 Demo 只会让站点看起来像半成品。

未来添加第一个真实 Case 时，再决定是否恢复：

- 需要列表卡片 → 恢复 `CaseCard`，或直接在分类页写 Markdown 列表。
- 需要元数据胶囊 → 恢复 `CaseMeta`，或只在 frontmatter 保留数据、正文不显示。
- 需要占位槽位 → 不需要；真实 Demo 直接写。

## 6. 页面与内容模型

### 6.1 路由

`cleanUrls: true`，所以链接不带 `.html`。

| URL                            | 文件                                       |
| ------------------------------ | ------------------------------------------ |
| `/`                            | `docs/index.md`                            |
| `/zh/`                         | `docs/zh/index.md`                         |
| `/cases/`                      | `docs/cases/index.md`                      |
| `/cases/ui-styling/`           | `docs/cases/ui-styling/index.md`           |
| `/cases/components/`           | `docs/cases/components/index.md`           |
| `/cases/application-platform/` | `docs/cases/application-platform/index.md` |
| `/cases/performance/`          | `docs/cases/performance/index.md`          |
| `/snippets/`                   | `docs/snippets/index.md`                   |
| `/notes/`                      | `docs/notes/index.md`                      |
| `/about/`                      | `docs/about/index.md`                      |

中文路由在同样的路径前加 `/zh`。文件树就是路由表，没有 rewrites 或额外路由配置。

### 6.2 当前内容结构

- **Cases**：总览页包含 4 个分类卡片和“添加案例”步骤；分类首页由一句定位 + 一个 `::: info` 空状态组成，没有列表。
- **Snippets**：总览页包含“添加片段”步骤和空的计划主题（CSS、TypeScript、Vue、Browser、Tooling），没有条目页。
- **Notes**：总览页包含“添加笔记”步骤和空的计划主题（CSS、JavaScript、Browser、Engineering），没有条目页。
- **About**：定位、原则、状态和维护方式；不是个人简历。

### 6.3 添加第一个真实 Case

1. 选分类：`ui-styling`、`components`、`application-platform`、`performance`。
2. 建 `docs/cases/<category>/<slug>/index.md` 和 `Demo.vue`。
3. 按五个小节写英文页：Problem、Demo、Implementation Notes、Alternatives、Verification。
4. 建 `docs/zh/cases/<category>/<slug>/index.md`，import 英文 `Demo.vue`。
5. 把分类首页的空状态替换成真实列表；如果只有一个案例，直接写一行链接也可以。
6. 在 `config.ts` 的 `enSidebar` / `zhSidebar` 加链接。
7. 运行 `pnpm check && pnpm docs:build`；确认 Demo、中文切换、侧边栏都正常。

`index.md` 的 frontmatter 最少保留：

```yaml
---
title: ...
description: ...
category: ui-styling
status: experimental
tech: [Vue 3, TypeScript, CSS]
created: '2026-12-12'
updated: '2026-12-12'
lastVerified: '—'
---
```

状态定义：

- `experimental`：能跑，但实现或结论可能变。
- `stable`：Demo、代码、限制都验证过。
- `deprecated`：不再推荐，但保留历史。

### 6.4 Snippet 和 Note

- 一个 Snippet 一个文件：`docs/snippets/<topic>.md`；中文镜像在 `docs/zh/snippets/<topic>.md`。
- 结构：`Problem` → `Code` → `Usage` → `Caveats`。
- 一个 Note 一个文件：`docs/notes/<topic>.md`；结构：一个明确结论 → 原理/证据 → 边界/验证。
- Snippet 不要求 Demo；Note 默认没有 Demo。需要 Demo 的内容应该写成 Case。
- 当前两个索引页只有 planned topics；只有存在真实内容的主题才加链接，不要先建空页。
- VitePress 的 `::: info` 默认标题是 `INFO`，不会跟随 `locales` 翻译；中文页写 `::: info 信息`，英文页保留 `::: info`。`markdown.container.infoLabel` 是全局配置，不能按语言分别设置。

### 6.5 手写索引的同步点

新增一个 Case 时，至少检查：

1. `docs/cases/<category>/index.md` 的列表。
2. `docs/zh/cases/<category>/index.md` 的列表。
3. `config.ts` 里 `enSidebar` 和 `zhSidebar` 的对应链接。
4. 如果它进入首页，`HomePage.vue` 的 `sections` 或 `directions`。

新增分类时还要改：

- `docs/cases/index.md` 与中文镜像的 `<CategoryCard>`。
- `HomePage.vue` 的 `directions`。
- 顶层 `nav`（如果分类需要出现在一级导航，当前四个分类不需要）。

这是当前最容易被漏掉的地方；条目少时手写比引入 loader 更便宜，超过每类约 12 条再考虑自动生成。

## 7. 自定义设计系统

全部样式在 `docs/.vitepress/theme/styles/`，只保留两个文件：`fl.css` 放 token 和自定义设计，`vp.css` 放 VitePress 变量与默认主题覆盖；没有 Tailwind、Naive UI 或 CSS-in-JS。

### 7.1 Token

亮色：

| Token              | 值        | 用途                  |
| ------------------ | --------- | --------------------- |
| `--fl-bg`          | `#f7f5f0` | 页面暖纸底            |
| `--fl-surface`     | `#fffdf8` | 卡片/终端外的表面     |
| `--fl-ink`         | `#1c1917` | 主文字、深色 mark     |
| `--fl-muted`       | `#6b6560` | 次级文字              |
| `--fl-line`        | `#e3ddd3` | 分隔线                |
| `--fl-accent`      | `#4338ca` | 品牌靛蓝、链接、hover |
| `--fl-terminal-bg` | `#161513` | 终端底色              |

暗色由 `.dark` 覆盖，主要区别是：背景 `#111110`、surface `#1a1917`、accent `#a5b4fc`、文字 `#f5f2ea`。同时覆盖了 VitePress 的 `--vp-c-*` 变量，所以默认主题的 nav、sidebar、正文、代码块会跟着变色。

### 7.2 布局与类名

- 所有自定义类以 `fl-` 开头；`.vp-*` 是对 VitePress 默认主题的选择器覆盖。
- 首页宽度 `max-width: 1184px`；Hero 桌面两列 `1.12fr / 0.88fr`，960px 以下单列，640px 以下收紧 padding 和字号。
- `fl-page-lede`：页面导语；`fl-topic`：Snippet/Note 计划主题行；`fl-feature-card`：首页板块/方向卡片。
- 空状态和提示统一用 VitePress 容器（当前空状态为 `::: info`），不再保留自定义提示块。
- `fl-category-card` 的样式是组件内 scoped；首页和自定义组件在 `styles/fl.css`，Markdown 排版和 VitePress 覆盖在 `styles/vp.css`。
- 字体只写了 `Inter` / `JetBrains Mono` 的 font stack，**没有加载字体文件**；没装这两个字体时会回退到系统字体。
- 用了 `color-mix()`、`backdrop-filter`、`prefers-reduced-motion`，目标浏览器是较新的现代浏览器。

### 7.3 视觉资产

- `docs/public/favicon.svg`、`docs/public/logo.svg`：L + specimen dot；暖墨底 `#1c1917`、奶油 L `#fffdf8`、赭石点 `#d6a45c`。
- `favicon` 在 `config.ts` 的 `head` 中引用；`logo` 在 `themeConfig.logo` 中引用，英文和中文都配置了。
- `docs/public/icons/` 下的 `vue.svg`、`naiveui.svg`、`note.svg` 当前没有被任何页面引用；如果近期不做技术栈徽章，可以直接删。
- `@lucide/vue` 已安装但未被使用；它应该从 `dependencies` 移除，或等到真正需要图标时再使用。

## 8. 哪些是自建的，哪些是 VitePress 原生

| 部分                                            | 来源                   | 说明                                             |
| ----------------------------------------------- | ---------------------- | ------------------------------------------------ |
| 路由、Markdown 渲染、代码高亮                   | VitePress              | 文件树即路由                                     |
| 默认 doc 布局、nav、sidebar、outline、prev/next | VitePress DefaultTheme | 通过 `theme/index.ts` 继承                       |
| 本地搜索、暗色切换、语言切换                    | VitePress              | `search.provider: 'local'` + `locales`           |
| 首页                                            | 自建                   | `layout: page` + `HomePage.vue`                  |
| Hero 终端                                       | 自建                   | `HeroTerminal.vue`，纯前端计时器                 |
| `CategoryCard`                                  | 自建                   | 全局注册，Markdown 直接使用                      |
| 设计 token、壳样式、响应式                      | 自建                   | `styles/fl.css`；VitePress 适配在 `vp.css`       |
| 中英文内容镜像                                  | 自建                   | 两套 Markdown + `useData().lang`                 |
| favicon / logo                                  | 自建                   | L + specimen mark                                |
| 分类索引、首页板块、sidebar                     | 手写                   | 没有 data loader / 自动生成                      |
| CI、Pages 部署、测试                            | 未配置                 | lint/format/typecheck 已本地配置，但没有 CI 门禁 |

没有引入的东西：Naive UI、Vue Router、Pinia、Vue I18n、Tailwind、CMS、数据库、单元测试。不是遗漏，是当前阶段刻意保持小。

## 9. 已知问题与注意事项

1. **当前没有真实内容**：4 个分类首页都是空状态，Snippets/Notes 只有计划主题。不要把它们误认为已完成案例。
2. **手写索引会漂移**：分类列表、sidebar、首页方向是三处独立数据；新增内容必须一起改。当前规模可以接受，超过每类约 12 条再考虑 loader。
3. **未使用依赖/资产**：`@lucide/vue` 在 `package.json` 的 `dependencies` 里但没有 import；`docs/public/icons/*.svg` 也没有被引用。接手后可以删，减少安装体积和误解。
4. **没有 CI 和测试**：lint/format 已配置，但还没有接入 CI；视觉和交互仍靠手工检查。不要在没有 `pnpm check && pnpm docs:build` 的情况下提交主题改动。
5. **esbuild build script 已批准**：`pnpm-workspace.yaml` 当前是 `allowBuilds.esbuild: true`。重装依赖若提示 build script 未批准，按当前 pnpm 版本恢复这个布尔值。
6. **`theme-color` 固定为亮色** `#f7f5f0`：暗色模式下浏览器地址栏可能仍是亮色。不是功能问题，介意时可以在主题切换时动态更新。
7. **没有部署工作流**：仓库里没有 `.github/workflows/`。GitHub Pages 需要手动配置或新增 Action；`base` 必须和仓库路径一致。
8. **Windows 脚本策略**：PowerShell 可能拦截 `pnpm.ps1`；用 `pnpm.cmd` 调用。不要为此改系统策略。

## 10. 建议的下一步

1. 从 `plan/first-batch-cases.md` 选一个真实案例，先把一个分类首页从空状态变成一条真实链接。
2. 写 Demo，再写页面；Demo 跑不起来就不发布。
3. 做完第一个再开第二个，不要同时留一堆半成品。
4. 在真正需要发布时再加 GitHub Actions；构建命令就是 `pnpm docs:build`，产物是 `docs/.vitepress/dist/`。
5. 清理未使用的 `@lucide/vue` 和 `docs/public/icons/`，保持依赖表诚实。

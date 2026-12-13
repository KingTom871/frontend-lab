# Frontend Lab

[English](README.md) | 简体中文

网站使用 VitePress 构建，计划通过 GitHub Pages 发布。

## 快速开始

```bash
git clone https://github.com/KingTom871/frontend-lab.git
cd frontend-lab
```

```bash
pnpm install
pnpm docs:dev
```

生产环境的 base path 是 `/frontend-lab/`。构建和预览：

```bash
pnpm docs:build
pnpm docs:preview
```

## 常用命令

```bash
pnpm lint          # ESLint
pnpm typecheck     # vue-tsc 类型检查
pnpm format:check  # 只检查 Prettier，不写文件
pnpm format        # 用 Prettier 重写文件
pnpm check         # 格式 + lint + 类型检查
```

格式和 lint 分开：Prettier 管排版，ESLint 管正确性。不要引入 `eslint-plugin-prettier`。

## 目录结构

```text
docs/                    # 站点内容，唯一会发布的部分
  cases/                 # 四个分类主页
  snippets/              # 代码片段
  notes/                 # 笔记
  about/                 # 介绍
  zh/                    # 中文镜像，路径与英文一致
  .vitepress/            # 配置、主题、共享组件
    theme/
      styles/            # vp.css、fl.css
      components/        # 自定义组件
```

## 自定义设计系统

```ts
import './styles/fl.css'
import './styles/vp.css'
```

`fl.css` 放 token 和自定义样式；`vp.css` 放 VitePress 变量和默认主题覆盖。不要在单个页面里重复引入。Markdown 页面和普通 Vue 组件会自动继承这些样式。

### Token

Token 定义在 `styles/fl.css`，暗色主题在 `.dark` 下覆盖。写样式时优先用 token，不要重复写十六进制色值。

| Token                 | 亮色      | 用途                     |
| --------------------- | --------- | ------------------------ |
| `--fl-bg`             | `#f7f5f0` | 页面背景                 |
| `--fl-surface`        | `#fffdf8` | 卡片、抬升表面           |
| `--fl-ink`            | `#1c1917` | 主文字                   |
| `--fl-muted`          | `#6b6560` | 次级文字                 |
| `--fl-line`           | `#e3ddd3` | 分隔线、边框             |
| `--fl-accent`         | `#4338ca` | 链接、强调、激活态       |
| `--fl-accent-soft`    | —         | hover 和提示块的浅色底   |
| `--fl-radius`         | `14px`    | 卡片和内容块圆角         |
| `--fl-terminal-bg`    | `#161513` | 终端背景（刻意保持深色） |
| `--fl-terminal-line`  | `#35312b` | 终端边框                 |
| `--fl-terminal-ink`   | `#f5f2ea` | 终端文字                 |
| `--fl-terminal-muted` | `#a8a29a` | 终端次级文字             |

示例：

```css
.my-panel {
  padding: 20px;
  border: 1px solid var(--fl-line);
  border-radius: var(--fl-radius);
  background: var(--fl-surface);
  color: var(--fl-ink);
}
```

VitePress 切到暗色时会在根元素加 `.dark`。如果只是颜色变化，不需要单独写一份暗色样式；结构确实不同再考虑。

### 内容类

下面这些是全局类，可以直接在 Markdown 里用：

- `.fl-page-lede`：页面顶部的导语。
- `.fl-topic-list` / `.fl-topic`：紧凑的列表。

```html
<p class="fl-page-lede">这一页是做什么的。</p>

<div class="fl-topic-list">
  <div class="fl-topic">
    <strong>CSS</strong>
    <span>层叠、布局和渲染。</span>
    <em>Planned</em>
  </div>
</div>
```

### 组件

**`HomePage`** 只由 `docs/index.md` 和 `docs/zh/index.md` 使用。这两个页面需要 `layout: page`、`sidebar: false`、`aside: false`。组件没有 props，通过 `useData()` 读取当前语言。

**`CategoryCard`** 已全局注册，可以直接在 Markdown 里使用。`link` 写站点相对路径，组件内部会调用 `withBase()`。

```md
<CategoryCard
  number="01"
  title="界面与样式"
  description="布局、字体、色彩、动效，以及它们背后的视觉系统。"
  link="/cases/ui-styling/"
/>
```

**`HeroTerminal`** 只属于 `HomePage`，没有公开 props，也没有全局注册。不要把它当成通用终端组件使用。

### 首页专用类

`fl-hero`、`fl-terminal*`、`fl-button`、`fl-feature-card`、`fl-direction`、`fl-grid`、`fl-home` 都和首页布局绑定。它们不是通用 UI 套件，不要在文档页里随手复用，除非确实要复刻首页结构。

### 使用原则

- 自定义类统一用 `fl-` 前缀；`.vp-*` 是 VitePress 的命名空间。
- 全局 CSS 只放多个页面共享的样式。单个 Case 的样式写在它自己的 `Demo.vue` 里，用 `scoped`。
- 空状态和提示优先用 VitePress 容器（`::: info`、`::: tip`、`::: warning`），不要用视觉块替代语义。
- 亮色、暗色都要看，1440px 和 390px 都要过一遍。

## License

见 [package.json](package.json)。

import { defineConfig } from 'vitepress'

const github = 'https://github.com/KingTom871/frontend-lab'

const enSidebar = {
  '/cases/': [
    {
      text: 'Cases',
      items: [{ text: 'Overview', link: '/cases/' }]
    },
    {
      text: 'UI & Styling',
      items: [{ text: 'Overview', link: '/cases/ui-styling/' }]
    },
    {
      text: 'Components & Interaction',
      items: [{ text: 'Overview', link: '/cases/components/' }]
    },
    {
      text: 'Application & Platform',
      items: [{ text: 'Overview', link: '/cases/application-platform/' }]
    },
    {
      text: 'Performance',
      items: [{ text: 'Overview', link: '/cases/performance/' }]
    }
  ],
  '/snippets/': [
    {
      text: 'Snippets',
      items: [{ text: 'Overview', link: '/snippets/' }]
    }
  ],
  '/notes/': [
    {
      text: 'Notes',
      items: [{ text: 'Overview', link: '/notes/' }]
    }
  ],
  '/about/': [
    {
      text: 'About',
      items: [{ text: 'Overview', link: '/about/' }]
    }
  ]
}

const zhSidebar = {
  '/zh/cases/': [
    {
      text: '案例',
      items: [{ text: '概览', link: '/zh/cases/' }]
    },
    {
      text: '界面与样式',
      items: [{ text: '概览', link: '/zh/cases/ui-styling/' }]
    },
    {
      text: '组件与交互',
      items: [{ text: '概览', link: '/zh/cases/components/' }]
    },
    {
      text: '应用与平台',
      items: [{ text: '概览', link: '/zh/cases/application-platform/' }]
    },
    {
      text: '性能',
      items: [{ text: '概览', link: '/zh/cases/performance/' }]
    }
  ],
  '/zh/snippets/': [
    {
      text: '片段',
      items: [{ text: '概览', link: '/zh/snippets/' }]
    }
  ],
  '/zh/notes/': [
    {
      text: '笔记',
      items: [{ text: '概览', link: '/zh/notes/' }]
    }
  ],
  '/zh/about/': [
    {
      text: '关于',
      items: [{ text: '概览', link: '/zh/about/' }]
    }
  ]
}

export default defineConfig({
  title: 'Frontend Lab',
  description: 'Small, runnable frontend experiments with the decisions written down.',
  base: '/frontend-lab/',
  cleanUrls: true,

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/frontend-lab/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#f7f5f0' }]
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Frontend Lab',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Cases', link: '/cases/' },
      { text: 'Snippets', link: '/snippets/' },
      { text: 'Notes', link: '/notes/' },
      { text: 'About', link: '/about/' }
    ],

    sidebar: enSidebar,

    socialLinks: [{ icon: 'github', link: github }],

    footer: {
      message: 'Built with VitePress',
      copyright: '© 2026 Frontend Lab'
    },

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },

    search: {
      provider: 'local'
    }
  },

  locales: {
    root: {
      label: 'English',
      lang: 'en-US'
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      description: '小型的、可运行的前端实验，以及背后的技术决策。',
      themeConfig: {
        logo: '/logo.svg',
        siteTitle: 'Frontend Lab',

        nav: [
          { text: '首页', link: '/zh/' },
          { text: '案例', link: '/zh/cases/' },
          { text: '片段', link: '/zh/snippets/' },
          { text: '笔记', link: '/zh/notes/' },
          { text: '关于', link: '/zh/about/' }
        ],

        sidebar: zhSidebar,

        socialLinks: [{ icon: 'github', link: github }],

        footer: {
          message: '使用 VitePress 构建',
          copyright: '© 2026 Frontend Lab'
        },

        outline: {
          level: [2, 3],
          label: '本页目录'
        },

        docFooter: {
          prev: '上一页',
          next: '下一页'
        },

        search: {
          provider: 'local'
        }
      }
    }
  }
})

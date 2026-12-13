<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import HeroTerminal from './HeroTerminal.vue'

const { lang } = useData()
const isZh = computed(() => lang.value.startsWith('zh'))
const prefix = computed(() => (isZh.value ? '/zh' : ''))

function href(path: string) {
  return withBase(`${prefix.value}${path}`)
}

const copy = computed(() =>
  isZh.value
    ? {
        kicker: '个人前端实验室',
        tagline: '让想法跑起来。',
        lede: '一些平时做的小东西、新想法和技术尝试',
        cases: '浏览案例',
        snippets: '查看代码片段',
        sections: '三个板块',
        directions: '四个方向'
      }
    : {
        kicker: 'A personal frontend laboratory',
        tagline: 'Ideas into practice.',
        lede: 'Small projects, interesting ideas, and useful things worth keeping.',
        cases: 'Explore cases',
        snippets: 'Browse snippets',
        sections: 'Three sections',
        directions: 'Four directions'
      }
)

const sections = computed(() =>
  isZh.value
    ? [
        {
          category: '01 · 案例',
          title: '案例',
          description: '完整、可运行的案例。包含完整的代码和需要引入的依赖，可以直接复用。',
          link: '/cases/'
        },
        {
          category: '02 · 代码片段',
          title: '代码片段',
          description: '短小、独立、可以复制。',
          link: '/snippets/'
        },
        {
          category: '03 · 笔记',
          title: '笔记',
          description: '开发经验，日常记录。',
          link: '/notes/'
        }
      ]
    : [
        {
          category: '01 · Cases',
          title: 'Cases',
          description:
            'Complete, runnable cases. Includes full code and dependencies that can be reused.',
          link: '/cases/'
        },
        {
          category: '02 · Snippets',
          title: 'Snippets',
          description: 'Snippets that can be copied and pasted.',
          link: '/snippets/'
        },
        {
          category: '03 · Notes',
          title: 'Notes',
          description: 'Development experience and daily records.',
          link: '/notes/'
        }
      ]
)

const directions = computed(() =>
  isZh.value
    ? [
        {
          number: '01',
          title: '界面',
          description: '布局、排版、色彩。',
          link: '/cases/ui-styling/'
        },
        {
          number: '02',
          title: '组件',
          description: '表单、弹层、拖拽、复杂 UI。',
          link: '/cases/components/'
        },
        {
          number: '03',
          title: '应用',
          description: '请求、认证、国际化、浏览器能力。',
          link: '/cases/application-platform/'
        },
        {
          number: '04',
          title: '性能',
          description: '渲染、加载。',
          link: '/cases/performance/'
        }
      ]
    : [
        {
          number: '01',
          title: 'UI',
          description: 'Layout, type, color.',
          link: '/cases/ui-styling/'
        },
        {
          number: '02',
          title: 'Components',
          description: 'Forms, overlays, drag, complex UI.',
          link: '/cases/components/'
        },
        {
          number: '03',
          title: 'Application',
          description: 'Requests, auth, i18n, browser APIs.',
          link: '/cases/application-platform/'
        },
        {
          number: '04',
          title: 'Performance',
          description: 'Rendering, loading.',
          link: '/cases/performance/'
        }
      ]
)
</script>

<template>
  <div class="fl-home">
    <section class="fl-hero">
      <div class="fl-hero__copy">
        <p class="fl-kicker">{{ copy.kicker }}</p>
        <h1>Frontend Lab</h1>
        <p class="fl-tagline">{{ copy.tagline }}</p>
        <p class="fl-lede">{{ copy.lede }}</p>

        <div class="fl-actions">
          <a class="fl-button fl-button--primary" :href="href('/cases/')">
            {{ copy.cases }}
            <span aria-hidden="true">→</span>
          </a>
          <a class="fl-button" :href="href('/snippets/')">
            {{ copy.snippets }}
          </a>
        </div>
      </div>

      <HeroTerminal />
    </section>

    <section class="fl-section" aria-labelledby="sections-heading">
      <div class="fl-section-head">
        <span class="fl-section-num">01</span>
        <h2 id="sections-heading">{{ copy.sections }}</h2>
      </div>

      <div class="fl-grid fl-grid--three">
        <a
          v-for="item in sections"
          :key="item.link"
          class="fl-feature-card"
          :href="href(item.link)"
        >
          <span class="fl-feature-card__category">{{ item.category }}</span>
          <span class="fl-feature-card__title">{{ item.title }}</span>
          <span class="fl-feature-card__description">{{ item.description }}</span>
          <span class="fl-feature-card__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <section class="fl-section" aria-labelledby="directions-heading">
      <div class="fl-section-head">
        <span class="fl-section-num">02</span>
        <h2 id="directions-heading">{{ copy.directions }}</h2>
      </div>

      <div class="fl-grid fl-grid--four">
        <a v-for="item in directions" :key="item.link" class="fl-direction" :href="href(item.link)">
          <span class="fl-direction__num">{{ item.number }}</span>
          <span class="fl-direction__title">{{ item.title }}</span>
          <span class="fl-direction__description">{{ item.description }}</span>
          <span class="fl-direction__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>

    <footer class="fl-home__footer">
      <a href="https://github.com/KingTom871/frontend-lab" target="_blank" rel="noreferrer">
        GitHub
      </a>
    </footer>
  </div>
</template>

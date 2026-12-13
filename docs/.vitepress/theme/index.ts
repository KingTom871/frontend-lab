// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import CategoryCard from './components/CategoryCard.vue'
import './styles/fl.css'
import './styles/vp.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('CategoryCard', CategoryCard)
  }
} satisfies Theme

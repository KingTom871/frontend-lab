<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{
  number: string
  title: string
  description: string
  link: string
}>()
</script>

<template>
  <a class="fl-category-card" :href="withBase(link)">
    <span class="fl-category-card__number">{{ number }}</span>
    <span class="fl-category-card__body">
      <span class="fl-category-card__title">{{ title }}</span>
      <span class="fl-category-card__description">{{ description }}</span>
    </span>
    <span class="fl-category-card__arrow" aria-hidden="true">→</span>
  </a>
</template>

<style scoped>
.fl-category-card {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 22px 0;
  border-top: 1px solid var(--fl-line);
  color: var(--fl-ink);
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    padding 0.2s ease;
}

.fl-category-card:last-child {
  border-bottom: 1px solid var(--fl-line);
}

.fl-category-card:hover {
  padding-right: 12px;
  padding-left: 12px;
  background: var(--fl-accent-soft);
}

.fl-category-card__number,
.fl-category-card__arrow {
  flex: none;
  color: var(--fl-muted);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  line-height: 1.8;
}

.fl-category-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
}

.fl-category-card__title {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
}

.fl-category-card__description {
  color: var(--fl-muted);
  font-size: 14px;
  line-height: 1.6;
}

.fl-category-card__arrow {
  transition: transform 0.2s ease;
}

.fl-category-card:hover .fl-category-card__arrow {
  transform: translateX(4px);
}
</style>

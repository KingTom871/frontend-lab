<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

type TerminalLine = {
  command: string
  output: string
}

const lines: TerminalLine[] = [
  {
    command: 'pnpm docs:dev',
    output: 'local: http://localhost:5173/'
  },
  {
    command: 'pnpm docs:build',
    output: 'build complete in 3.42s'
  },
  {
    command: 'pnpm fix-everything',
    output: 'Error: everything is broken'
  },
  {
    command: 'git commit -m "record decision"',
    output: '[main 4f2a1c7] 1 file changed'
  },
  {
    command: 'pnpm docs:preview',
    output: 'preview: http://localhost:4173/'
  },
  {
    command: 'sudo make me a sandwich',
    output: 'Okay.'
  }
]

const index = ref(0)
const typed = ref('')
const outputVisible = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

const active = computed(() => lines[index.value])

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer)
    timer = undefined
  }
}

function schedule(task: () => void, delay: number) {
  clearTimer()
  timer = setTimeout(task, delay)
}

function typeCommand() {
  const target = lines[index.value].command

  if (typed.value.length < target.length) {
    const next = target[typed.value.length]
    typed.value += next
    const delay = /[\s-]/.test(next) ? 70 : 38 + (next.charCodeAt(0) % 32)
    schedule(typeCommand, delay)
    return
  }

  outputVisible.value = true
  schedule(eraseOutput, 3000)
}

function eraseOutput() {
  outputVisible.value = false
  schedule(eraseCommand, 300)
}

function eraseCommand() {
  if (typed.value.length > 0) {
    typed.value = typed.value.slice(0, -1)
    schedule(eraseCommand, 18)
    return
  }

  index.value = (index.value + 1) % lines.length
  schedule(typeCommand, 800)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    typed.value = lines[0].command
    outputVisible.value = true
    return
  }

  schedule(typeCommand, 260)
})

onBeforeUnmount(clearTimer)
</script>

<template>
  <div class="fl-hero-visual" role="img">
    <div class="fl-terminal" aria-hidden="true">
      <div class="fl-terminal__chrome">
        <span class="fl-terminal__lights">
          <i></i>
          <i></i>
          <i></i>
        </span>
        <span class="fl-terminal__title">frontend-lab — zsh</span>
        <span class="fl-terminal__live">
          <i></i>
          live
        </span>
      </div>

      <div class="fl-terminal__body">
        <p class="fl-terminal__path">~/frontend-lab</p>

        <div class="fl-terminal__line">
          <span class="fl-terminal__prompt">$</span>
          <span class="fl-terminal__command">{{ typed }}</span>
          <span class="fl-terminal__cursor"></span>
        </div>

        <div class="fl-terminal__output" :class="{ 'is-visible': outputVisible }">
          <span class="fl-terminal__output-mark">→</span>
          <span>{{ active.output }}</span>
        </div>

        <div class="fl-terminal__footer">
          <span>main</span>
          <span>utf-8</span>
          <span>vue 3</span>
          <span>vite</span>
        </div>
      </div>
    </div>
  </div>
</template>

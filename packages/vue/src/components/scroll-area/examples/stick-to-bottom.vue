<script setup lang="ts">
import { ScrollArea, useStickToBottom } from '@ark-ui/vue/scroll-area'
import { ref, watchEffect } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/scroll-area.module.css'

const messages = ref(Array.from({ length: 12 }, (_, index) => index + 1))
const streaming = ref(true)
const stickToBottom = useStickToBottom()

watchEffect((onCleanup) => {
  if (!streaming.value) return
  const timer = setInterval(() => {
    messages.value = [...messages.value, messages.value.length + 1]
  }, 800)
  onCleanup(() => clearInterval(timer))
})
</script>

<template>
  <div class="stack">
    <button type="button" :class="button.Root" @click="streaming = !streaming">
      {{ streaming ? 'Pause' : 'Stream' }}
    </button>
    <ScrollArea.Root :class="[styles.Root, styles.Chat]">
      <ScrollArea.Viewport :ref="stickToBottom.viewportRef" :class="styles.Viewport">
        <ScrollArea.Content :ref="stickToBottom.contentRef" :class="styles.Content">
          <p v-for="message in messages" :key="message" :class="styles.Message">Message {{ message }}</p>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar :class="styles.Scrollbar">
        <ScrollArea.Thumb :class="styles.Thumb" />
      </ScrollArea.Scrollbar>
      <button
        v-if="stickToBottom.unseen"
        type="button"
        :class="styles.JumpToLatest"
        @click="stickToBottom.scrollToBottom({ behavior: 'smooth' })"
      >
        Jump to latest
      </button>
    </ScrollArea.Root>
  </div>
</template>

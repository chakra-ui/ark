<script setup lang="ts">
import { useAnimationFrame } from '@ark-ui/vue/timers'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/timers.module.css'

const items = ref(Array.from({ length: 5 }, (_, index) => index + 1))
const listRef = ref<HTMLUListElement | null>(null)
const frame = useAnimationFrame()

const addItem = () => {
  items.value = [...items.value, items.value.length + 1]
  frame.request(() => {
    const list = listRef.value
    if (list) list.scrollTop = list.scrollHeight
  })
}
</script>

<template>
  <div class="stack">
    <ul ref="listRef" :class="styles.List">
      <li v-for="item in items" :key="item" :class="styles.Item">Item {{ item }}</li>
    </ul>
    <button type="button" :class="button.Root" @click="addItem">Add item</button>
  </div>
</template>

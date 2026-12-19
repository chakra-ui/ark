<script setup lang="ts">
import { Presence } from '@ark-ui/vue/presence'
import { XIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/presence.module.css'

interface Notification {
  id: number
  text: string
  present: boolean
}

let nextId = 1

const items = ref<Notification[]>([])

const add = () => {
  const id = nextId++
  items.value = [...items.value, { id, text: `Notification ${id}`, present: true }]
}

const dismiss = (id: number) => {
  items.value = items.value.map((item) => (item.id === id ? { ...item, present: false } : item))
}

const remove = (id: number) => {
  items.value = items.value.filter((item) => item.id !== id)
}
</script>

<template>
  <div class="stack">
    <button :class="button.Root" type="button" @click="add">Add notification</button>
    <div :class="styles.List">
      <Presence
        v-for="item in items"
        :key="item.id"
        :present="item.present"
        unmount-on-exit
        :class="styles.Notification"
        @exit-complete="remove(item.id)"
      >
        {{ item.text }}
        <button type="button" :class="styles.Dismiss" aria-label="Dismiss" @click="dismiss(item.id)">
          <XIcon />
        </button>
      </Presence>
    </div>
  </div>
</template>

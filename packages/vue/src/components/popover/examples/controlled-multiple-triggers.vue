<script setup lang="ts">
import { Popover } from '@ark-ui/vue/popover'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { id: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { id: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { id: 'archive', label: 'Archive', detail: 'Move this item to the archive.' },
]

const open = ref(false)
const triggerValue = ref<string | null>(null)
const activeItem = computed(() => items.find((item) => item.id === triggerValue.value))

const openArchive = () => {
  triggerValue.value = 'archive'
  open.value = true
}
</script>

<template>
  <Popover.Root v-model:open="open" v-model:trigger-value="triggerValue">
    <div :class="button.Group">
      <Popover.Trigger v-for="item in items" :key="item.id" :value="item.id" :class="button.Root">
        {{ item.label }}
      </Popover.Trigger>
      <button type="button" :class="button.Root" @click="openArchive">Open Archive from code</button>
    </div>
    <Teleport to="body">
      <Popover.Positioner :class="styles.Positioner">
        <Popover.Content :class="styles.Content">
          <Popover.Title :class="styles.Title">{{ activeItem?.label }}</Popover.Title>
          <Popover.Description :class="styles.Description">{{ activeItem?.detail }}</Popover.Description>
        </Popover.Content>
      </Popover.Positioner>
    </Teleport>
  </Popover.Root>
</template>

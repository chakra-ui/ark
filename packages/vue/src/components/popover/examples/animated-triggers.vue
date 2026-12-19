<script setup lang="ts">
import { Popover } from '@ark-ui/vue/popover'
import button from 'styles/button.module.css'
import styles from 'styles/popover.module.css'

const items = [
  { value: 'share', label: 'Share', detail: 'Share this item with others via link or email.' },
  { value: 'export', label: 'Export', detail: 'Export as PDF, CSV or JSON.' },
  { value: 'archive', label: 'Archive', detail: 'Move this item to the archive. You can restore it at any time.' },
]
</script>

<template>
  <Popover.Root>
    <div :class="button.Group">
      <Popover.Trigger v-for="item in items" :key="item.value" :value="item.value" :class="button.Root">
        {{ item.label }}
      </Popover.Trigger>
    </div>
    <Teleport to="body">
      <Popover.Positioner :class="styles.AnimatedPositioner">
        <Popover.Viewport :class="styles.Viewport">
          <Popover.Content v-for="item in items" :key="item.value" :value="item.value" :class="styles.ViewportContent">
            <Popover.Title :class="styles.Title">{{ item.label }}</Popover.Title>
            <Popover.Description :class="styles.Description">{{ item.detail }}</Popover.Description>
          </Popover.Content>
        </Popover.Viewport>
      </Popover.Positioner>
    </Teleport>
  </Popover.Root>
</template>

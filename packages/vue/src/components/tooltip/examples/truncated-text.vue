<script setup lang="ts">
import { Tooltip } from '@ark-ui/vue/tooltip'
import { ref } from 'vue'
import styles from 'styles/tooltip.module.css'

const files = [
  'invoice-0042.pdf',
  'Q3 board meeting – financial summary and forecast.xlsx',
  'logo.svg',
  'customer-interviews-transcripts-march-2026-final-v2.docx',
]

const openFile = ref<string | null>(null)

const isTruncated = (name: string) => {
  const el = document.querySelector<HTMLElement>(`[data-file="${CSS.escape(name)}"]`)
  return !!el && el.scrollWidth > el.clientWidth
}

const onOpenChange = (name: string, open: boolean) => {
  if (open && isTruncated(name)) openFile.value = name
  else if (openFile.value === name) openFile.value = null
}
</script>

<template>
  <ul :class="styles.Files">
    <li v-for="name in files" :key="name">
      <Tooltip.Root
        :open="openFile === name"
        :positioning="{ placement: 'right' }"
        @open-change="(details) => onOpenChange(name, details.open)"
      >
        <Tooltip.Trigger :class="styles.FileName" :data-file="name">{{ name }}</Tooltip.Trigger>
        <Teleport to="body">
          <Tooltip.Positioner :class="styles.Positioner">
            <Tooltip.Content :class="styles.Content">{{ name }}</Tooltip.Content>
          </Tooltip.Positioner>
        </Teleport>
      </Tooltip.Root>
    </li>
  </ul>
</template>

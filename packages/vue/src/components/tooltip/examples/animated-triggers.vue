<script setup lang="ts">
import { Tooltip } from '@ark-ui/vue/tooltip'
import { BoldIcon, ItalicIcon, StrikethroughIcon, UnderlineIcon } from 'lucide-vue-next'
import styles from 'styles/tooltip.module.css'

const tools = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic text', icon: ItalicIcon },
  { value: 'underline', label: 'Underline the selected text', icon: UnderlineIcon },
  { value: 'strikethrough', label: 'Strikethrough', icon: StrikethroughIcon },
]
</script>

<template>
  <Tooltip.Root>
    <div :class="styles.Toolbar">
      <Tooltip.Trigger
        v-for="tool in tools"
        :key="tool.value"
        :value="tool.value"
        :class="styles.ToolbarButton"
        :aria-label="tool.label"
      >
        <component :is="tool.icon" />
      </Tooltip.Trigger>
    </div>
    <Teleport to="body">
      <Tooltip.Positioner :class="styles.AnimatedPositioner">
        <Tooltip.Viewport :class="styles.Viewport">
          <Tooltip.Content v-for="tool in tools" :key="tool.value" :value="tool.value" :class="styles.ViewportContent">
            {{ tool.label }}
          </Tooltip.Content>
        </Tooltip.Viewport>
      </Tooltip.Positioner>
    </Teleport>
  </Tooltip.Root>
</template>

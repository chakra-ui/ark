<script setup lang="ts">
import { Tooltip } from '@ark-ui/vue/tooltip'
import { BoldIcon, ItalicIcon, UnderlineIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/tooltip.module.css'

const tools = [
  { id: 'bold', label: 'Bold', icon: BoldIcon },
  { id: 'italic', label: 'Italic', icon: ItalicIcon },
  { id: 'underline', label: 'Underline', icon: UnderlineIcon },
]

const open = ref(false)
const triggerValue = ref<string | null>(null)
const activeTool = computed(() => tools.find((tool) => tool.id === triggerValue.value))

const showUnderline = () => {
  triggerValue.value = 'underline'
  open.value = true
}
</script>

<template>
  <Tooltip.Root v-model:open="open" v-model:trigger-value="triggerValue">
    <div :class="button.Group">
      <div :class="styles.Toolbar">
        <Tooltip.Trigger
          v-for="tool in tools"
          :key="tool.id"
          :value="tool.id"
          :class="styles.ToolbarButton"
          :aria-label="tool.label"
        >
          <component :is="tool.icon" />
        </Tooltip.Trigger>
      </div>
      <button type="button" :class="button.Root" @click="showUnderline">Show Underline hint</button>
    </div>
    <Teleport to="body">
      <Tooltip.Positioner :class="styles.Positioner">
        <Tooltip.Content :class="styles.Content">{{ activeTool?.label }}</Tooltip.Content>
      </Tooltip.Positioner>
    </Teleport>
  </Tooltip.Root>
</template>

<script setup lang="ts">
import { Toolbar } from '@ark-ui/vue/toolbar'
import { EraserIcon, MousePointer2Icon, PenIcon, SquareIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import styles from 'styles/toolbar.module.css'

const tools = [
  { value: 'select', label: 'Select', icon: MousePointer2Icon },
  { value: 'pen', label: 'Pen', icon: PenIcon },
  { value: 'shape', label: 'Shape', icon: SquareIcon },
  { value: 'eraser', label: 'Eraser', icon: EraserIcon },
]

const tool = ref('select')
const label = computed(() => tools.find((t) => t.value === tool.value)?.label)
</script>

<template>
  <div :class="styles.Canvas">
    <Toolbar.Root :class="styles.Root" orientation="vertical" aria-label="Drawing tools">
      <Toolbar.Item
        v-for="item in tools"
        :key="item.value"
        :value="item.value"
        :class="styles.Item"
        :aria-label="item.label"
        :aria-pressed="tool === item.value"
        @click="tool = item.value"
      >
        <component :is="item.icon" />
      </Toolbar.Item>
    </Toolbar.Root>
    <p :class="styles.Preview">Tool: {{ label }}</p>
  </div>
</template>

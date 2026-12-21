<script setup lang="ts">
import { Toolbar } from '@ark-ui/vue/toolbar'
import { BoldIcon, ItalicIcon, LinkIcon, UnderlineIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
  { value: 'underline', label: 'Underline', icon: UnderlineIcon },
]

const active = ref<string[]>(['bold'])

const toggle = (value: string) => {
  active.value = active.value.includes(value) ? active.value.filter((v) => v !== value) : [...active.value, value]
}
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Formatting">
      <Toolbar.Item
        v-for="format in formats"
        :key="format.value"
        :value="format.value"
        :class="styles.Item"
        :aria-label="format.label"
        :aria-pressed="active.includes(format.value)"
        @click="toggle(format.value)"
      >
        <component :is="format.icon" />
      </Toolbar.Item>
      <Toolbar.Separator :class="styles.Separator" />
      <Toolbar.Item value="link" :class="styles.Item">
        <LinkIcon />
        Insert link
      </Toolbar.Item>
    </Toolbar.Root>
    <p :class="styles.Preview" :data-format="active.join(' ')">The quarterly report is ready for review.</p>
  </div>
</template>

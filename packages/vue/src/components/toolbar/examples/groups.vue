<script setup lang="ts">
import { Toolbar } from '@ark-ui/vue/toolbar'
import { BoldIcon, ItalicIcon, Redo2Icon, Undo2Icon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/toolbar.module.css'

const versions = ['Draft', 'Draft with intro', 'Draft with intro and summary']
const last = versions.length - 1

const index = ref(last)
const format = ref<string[]>([])

const toggle = (value: string) => {
  format.value = format.value.includes(value) ? format.value.filter((v) => v !== value) : [...format.value, value]
}
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Editor">
      <Toolbar.Group value="history" :class="styles.Group" aria-label="History">
        <Toolbar.Item
          value="undo"
          :class="styles.Item"
          aria-label="Undo"
          :disabled="index === 0"
          @click="index = Math.max(0, index - 1)"
        >
          <Undo2Icon />
        </Toolbar.Item>
        <Toolbar.Item
          value="redo"
          :class="styles.Item"
          aria-label="Redo"
          :disabled="index === last"
          @click="index = Math.min(last, index + 1)"
        >
          <Redo2Icon />
        </Toolbar.Item>
      </Toolbar.Group>
      <Toolbar.Separator :class="styles.Separator" />
      <Toolbar.Group value="style" :class="styles.Group" aria-label="Text style">
        <Toolbar.Item
          value="bold"
          :class="styles.Item"
          aria-label="Bold"
          :aria-pressed="format.includes('bold')"
          @click="toggle('bold')"
        >
          <BoldIcon />
        </Toolbar.Item>
        <Toolbar.Item
          value="italic"
          :class="styles.Item"
          aria-label="Italic"
          :aria-pressed="format.includes('italic')"
          @click="toggle('italic')"
        >
          <ItalicIcon />
        </Toolbar.Item>
      </Toolbar.Group>
      <Toolbar.Separator :class="styles.Separator" />
      <Toolbar.Link value="shortcuts" :class="styles.Item" href="#shortcuts">Shortcuts</Toolbar.Link>
    </Toolbar.Root>
    <p :class="styles.Preview" :data-format="format.join(' ')">{{ versions[index] }}</p>
  </div>
</template>

<script setup lang="ts">
import { ToggleGroup } from '@ark-ui/vue/toggle-group'
import { Toolbar } from '@ark-ui/vue/toolbar'
import { AlignCenterIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import styles from 'styles/toolbar.module.css'

const formats = [
  { value: 'bold', label: 'Bold', icon: BoldIcon },
  { value: 'italic', label: 'Italic', icon: ItalicIcon },
]

const alignments = [
  { value: 'left', label: 'Align left', icon: AlignLeftIcon },
  { value: 'center', label: 'Align center', icon: AlignCenterIcon },
  { value: 'right', label: 'Align right', icon: AlignRightIcon },
]

const format = ref<string[]>([])
const align = ref(['left'])
</script>

<template>
  <div :class="styles.Editor">
    <Toolbar.Root :class="styles.Root" aria-label="Formatting">
      <ToggleGroup.Root v-model="format" :class="styles.Group" aria-label="Text style" multiple>
        <ToggleGroup.Item
          v-for="item in formats"
          :key="item.value"
          :value="item.value"
          :class="styles.Item"
          :aria-label="item.label"
        >
          <component :is="item.icon" />
        </ToggleGroup.Item>
      </ToggleGroup.Root>
      <Toolbar.Separator :class="styles.Separator" />
      <ToggleGroup.Root v-model="align" :class="styles.Group" aria-label="Text alignment" :deselectable="false">
        <ToggleGroup.Item
          v-for="item in alignments"
          :key="item.value"
          :value="item.value"
          :class="styles.Item"
          :aria-label="item.label"
        >
          <component :is="item.icon" />
        </ToggleGroup.Item>
      </ToggleGroup.Root>
    </Toolbar.Root>
    <p :class="styles.Preview" :data-format="format.join(' ')" :data-align="align[0]">Meeting notes, Thursday 10:00</p>
  </div>
</template>

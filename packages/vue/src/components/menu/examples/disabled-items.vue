<script setup lang="ts">
import { Menu } from '@ark-ui/vue/menu'
import { ChevronDownIcon } from 'lucide-vue-next'
import { ref } from 'vue'
import field from 'styles/field.module.css'
import styles from 'styles/menu.module.css'

const text = ref('')
const clipboard = ref('')

const handleSelect = (value: string) => {
  if (value === 'cut') {
    clipboard.value = text.value
    text.value = ''
  }
  if (value === 'copy') clipboard.value = text.value
  if (value === 'paste') text.value += clipboard.value
  if (value === 'clear') text.value = ''
}
</script>

<template>
  <div class="stack">
    <input :class="field.Input" aria-label="Note" placeholder="Type a note, then open Edit" v-model="text" />
    <Menu.Root @select="(details) => handleSelect(details.value)">
      <Menu.Trigger :class="styles.Trigger">
        Edit
        <Menu.Indicator :class="styles.Indicator">
          <ChevronDownIcon />
        </Menu.Indicator>
      </Menu.Trigger>
      <Menu.Positioner :class="styles.Positioner">
        <Menu.Content :class="styles.Content">
          <Menu.List :class="styles.List">
            <Menu.Item :class="styles.Item" value="cut" :disabled="!text">Cut</Menu.Item>
            <Menu.Item :class="styles.Item" value="copy" :disabled="!text">Copy</Menu.Item>
            <Menu.Item :class="styles.Item" value="paste" :disabled="!clipboard">Paste</Menu.Item>
            <Menu.Separator :class="styles.Separator" />
            <Menu.Item :class="styles.Item" value="clear" :disabled="!text">Clear</Menu.Item>
          </Menu.List>
        </Menu.Content>
      </Menu.Positioner>
    </Menu.Root>
  </div>
</template>

<script setup lang="ts">
import { Editable, useEditable } from '@ark-ui/vue/editable'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

const value = ref('Hello World')
const editable = useEditable({
  getValueText: () => value.value,
  onCommit: (details) => {
    value.value = details.text
  },
})
</script>

<template>
  <div class="stack">
    <Editable.RootProvider :value="editable">
      <div :class="styles.Root">
        <span :class="styles.Label">Title</span>
        <div :class="styles.Area">
          <Editable.Input :class="styles.Input" aria-label="Title" placeholder="Enter text..." />
          <Editable.Preview :class="styles.Preview">{{ value || 'Enter text...' }}</Editable.Preview>
        </div>
      </div>
    </Editable.RootProvider>
    <button type="button" :class="button.Root" :disabled="editable.editing" @click="editable.edit()">Edit</button>
  </div>
</template>

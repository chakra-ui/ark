<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/editable.module.css'

const value = ref('Hello World')
const editingValue = ref<string | null>(null)
</script>

<template>
  <div class="stack">
    <Editable.Root
      v-model:editing-value="editingValue"
      :get-value-text="() => value"
      @commit="(details) => (value = details.text)"
    >
      <div :class="styles.Root">
        <span :class="styles.Label">Title</span>
        <div :class="styles.Area">
          <Editable.Input :class="styles.Input" aria-label="Title" placeholder="Enter text..." />
          <Editable.Preview :class="styles.Preview">{{ value || 'Enter text...' }}</Editable.Preview>
        </div>
      </div>
    </Editable.Root>
    <button type="button" :class="button.Root" :disabled="editingValue !== null" @click="editingValue = ''">
      Start editing
    </button>
  </div>
</template>

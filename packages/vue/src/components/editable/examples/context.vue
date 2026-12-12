<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { ref } from 'vue'
import styles from 'styles/editable.module.css'

const value = ref('Hello World')
</script>

<template>
  <Editable.Root :get-value-text="() => value" @commit="(details) => (value = details.text)">
    <div :class="styles.Root">
      <span :class="styles.Label">Title</span>
      <div :class="styles.Area">
        <Editable.Input :class="styles.Input" aria-label="Title" placeholder="Enter text..." />
        <Editable.Preview :class="styles.Preview">{{ value || 'Enter text...' }}</Editable.Preview>
      </div>
      <Editable.Context v-slot="{ editing }">
        <span :class="styles.HelperText">
          {{ editing ? 'Enter to save, Esc to cancel' : 'Click the text to edit' }}
        </span>
      </Editable.Context>
    </div>
  </Editable.Root>
</template>

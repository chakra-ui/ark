<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { ref } from 'vue'
import styles from 'styles/editable.module.css'

const value = ref('Ark UI is a headless component library for building reusable, scalable design systems.')
</script>

<template>
  <Editable.Root activation-mode="dblclick" :get-value-text="() => value" @commit="(details) => (value = details.text)">
    <div :class="styles.Root">
      <span :class="styles.Label">Description</span>
      <div :class="styles.Area">
        <Editable.Input
          :class="styles.Textarea"
          aria-label="Description"
          placeholder="Enter a description..."
          #render="ctx"
        >
          <textarea v-bind="ctx.props" />
        </Editable.Input>
        <Editable.Preview :class="styles.Textarea">{{ value || 'Enter a description...' }}</Editable.Preview>
      </div>
      <div :class="styles.HelperText">Press Cmd + Enter to save</div>
    </div>
  </Editable.Root>
</template>

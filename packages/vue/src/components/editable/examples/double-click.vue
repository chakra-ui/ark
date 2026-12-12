<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { ref } from 'vue'
import styles from 'styles/editable.module.css'

const value = ref('Double-click to edit')
</script>

<template>
  <Editable.Root activation-mode="dblclick" :get-value-text="() => value" @commit="(details) => (value = details.text)">
    <div :class="styles.Root">
      <span :class="styles.Label">Title</span>
      <div :class="styles.Area">
        <Editable.Input :class="styles.Input" aria-label="Title" />
        <Editable.Preview :class="styles.Preview">{{ value }}</Editable.Preview>
      </div>
    </div>
  </Editable.Root>
</template>

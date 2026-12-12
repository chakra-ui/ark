<script setup lang="ts">
import { Progress, useProgress } from '@ark-ui/vue/progress'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/progress.module.css'

const value = ref<number | null>(42)
const progress = useProgress(() => ({ value: value.value }))
</script>

<template>
  <div class="stack">
    <button :class="button.Root" @click="value = 100">Set to Max</button>
    <Progress.RootProvider :class="styles.Root" :value="progress">
      <Progress.Label :class="styles.Label">Label</Progress.Label>
      <Progress.ValueText :class="styles.ValueText" />
      <Progress.Track :class="styles.Track">
        <Progress.Range :class="styles.Range" />
      </Progress.Track>
    </Progress.RootProvider>
  </div>
</template>

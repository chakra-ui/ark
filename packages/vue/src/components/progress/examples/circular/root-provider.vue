<script setup lang="ts">
import { Progress, useProgress } from '@ark-ui/vue/progress'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/progress-circular.module.css'

const value = ref<number | null>(42)
const progress = useProgress(() => ({ value: value.value }))
</script>

<template>
  <div class="stack">
    <button :class="button.Root" @click="value = 100">Set to Max</button>
    <Progress.RootProvider :class="styles.Root" :value="progress">
      <div :class="styles.CircleContainer">
        <Progress.Circle :class="styles.Circle">
          <Progress.CircleTrack :class="styles.CircleTrack" />
          <Progress.CircleRange :class="styles.CircleRange" />
        </Progress.Circle>
        <Progress.ValueText :class="styles.ValueText" />
      </div>
    </Progress.RootProvider>
  </div>
</template>

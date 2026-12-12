<script setup lang="ts">
import { Progress, type ProgressRootProps } from '@ark-ui/vue/progress'

const props = defineProps<ProgressRootProps>()
</script>

<template>
  <Progress.Root v-bind="props">
    <Progress.Label>Label</Progress.Label>
    <Progress.ValueText />
    <Progress.View state="loading" />
    <Progress.Track>
      <Progress.Range />
    </Progress.Track>
    <Progress.Circle>
      <Progress.CircleTrack />
      <Progress.CircleRange />
    </Progress.Circle>
  </Progress.Root>
</template>

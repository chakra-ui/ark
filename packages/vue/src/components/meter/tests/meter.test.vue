<script setup lang="ts">
import { Meter, type MeterRootProps } from '@ark-ui/vue/meter'

const props = defineProps<MeterRootProps>()
</script>

<template>
  <Meter.Root v-bind="props">
    <Meter.Label>Storage used</Meter.Label>
    <Meter.ValueText />
    <Meter.Track>
      <Meter.Indicator />
    </Meter.Track>
  </Meter.Root>
</template>

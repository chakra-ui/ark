<script setup lang="ts">
import { Meter, useMeter } from '@ark-ui/vue/meter'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/meter.module.css'

const value = ref(40)
const meter = useMeter(() => ({ value: value.value }))
</script>

<template>
  <div :class="styles.Stack">
    <Meter.RootProvider :class="styles.Root" :value="meter">
      <Meter.Label :class="styles.Label">Daily goal</Meter.Label>
      <Meter.ValueText :class="styles.ValueText" />
      <Meter.Track :class="styles.Track">
        <Meter.Indicator :class="styles.Indicator" />
      </Meter.Track>
    </Meter.RootProvider>
    <div class="hstack">
      <button type="button" :class="button.Root" @click="value = Math.max(value - 10, meter.min)">-10</button>
      <button type="button" :class="button.Root" @click="value = Math.min(value + 10, meter.max)">+10</button>
      <button type="button" :class="button.Root" @click="value = meter.max">Complete</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { NumberFlow, useNumberFlow } from '@ark-ui/vue/number-flow'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/number-flow.module.css'

const value = ref(6800)
const numberFlow = useNumberFlow(() => ({ value: value.value }))
</script>

<template>
  <div :class="styles.Card">
    <span :class="styles.Label">Daily steps</span>
    <NumberFlow.RootProvider :value="numberFlow" :class="[styles.Root, styles.Display]">
      <NumberFlow.Segments />
      <NumberFlow.HiddenValueText />
    </NumberFlow.RootProvider>
    <div :class="styles.Actions">
      <button type="button" :class="button.Root" @click="value -= 500">-500</button>
      <button type="button" :class="button.Root" @click="value += 500">+500</button>
    </div>
  </div>
</template>

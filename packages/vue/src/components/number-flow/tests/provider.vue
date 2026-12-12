<script setup lang="ts">
import { ref } from 'vue'
import { NumberFlow, useNumberFlow } from '../index.ts'
import type { RootProps } from '../number-flow.types.ts'

const props = defineProps<RootProps>()
const value = ref(props.value)
const numberFlow = useNumberFlow(() => ({ ...props, value: value.value }))
</script>

<template>
  <NumberFlow.RootProvider :value="numberFlow">
    <NumberFlow.Segments />
    <NumberFlow.HiddenValueText />
  </NumberFlow.RootProvider>
  <button @click="value = 13.5">Update</button>
</template>

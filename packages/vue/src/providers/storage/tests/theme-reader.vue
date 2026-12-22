<script setup lang="ts">
import { type ValueStorage, useStorage } from '../index.ts'

const props = defineProps<{ storage: ValueStorage<string>; label: string }>()

const { value: theme, set, remove } = useStorage({ storage: props.storage })
</script>

<template>
  <div>
    <output :aria-label="label">{{ theme }}</output>
    <button @click="set('dark')">{{ label }} dark</button>
    <button @click="remove()">{{ label }} reset</button>
  </div>
</template>

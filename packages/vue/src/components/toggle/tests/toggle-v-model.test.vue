<script setup lang="ts">
import { Toggle } from '@ark-ui/vue/toggle'
import { ref } from 'vue'

const pressed = ref(false)
</script>

<template>
  <button type="button" @click="pressed = true">set pressed</button>
  <Toggle.Root aria-label="Favorite" v-model:pressed="pressed" />
  <output data-testid="pressed">{{ pressed }}</output>
</template>

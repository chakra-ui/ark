<script setup lang="ts">
import { Frame } from '@ark-ui/vue/frame'

const emit = defineEmits<{ mount: []; unmount: [] }>()
</script>

<template>
  <Frame title="Preview" @mount="emit('mount')" @unmount="emit('unmount')">
    <p>Inside the frame</p>
  </Frame>
</template>

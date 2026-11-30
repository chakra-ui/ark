<script setup lang="ts">
import { FocusTrap } from '@ark-ui/vue/focus-trap'
import { ref } from 'vue'

const emit = defineEmits<{ activate: []; deactivate: [] }>()

const disabled = ref(true)
</script>

<template>
  <button type="button" @click="disabled = false">Outside</button>
  <FocusTrap :disabled="disabled" @activate="emit('activate')" @deactivate="emit('deactivate')">
    <button type="button">Inside</button>
    <button type="button" @click="disabled = true">Release</button>
  </FocusTrap>
</template>

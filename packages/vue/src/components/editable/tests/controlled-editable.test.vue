<script setup lang="ts">
import { Editable } from '@ark-ui/vue/editable'
import { ref } from 'vue'

const value = ref('React')
const editingValue = ref<string | null>(null)
</script>

<template>
  <Editable.Root
    v-model:editing-value="editingValue"
    :get-value-text="() => value"
    @commit="(details) => (value = details.text)"
  >
    <Editable.Input aria-label="Label" />
    <Editable.Preview>{{ value }}</Editable.Preview>
  </Editable.Root>
  <output data-testid="editing">{{ String(editingValue) }}</output>
  <button type="button" @click="editingValue = ''">Start</button>
</template>

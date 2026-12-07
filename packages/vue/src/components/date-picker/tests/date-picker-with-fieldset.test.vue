<script setup lang="ts">
import { DatePicker } from '@ark-ui/vue/date-picker'
import { Fieldset, type FieldsetRootProps } from '@ark-ui/vue/fieldset'

defineProps<FieldsetRootProps>()
</script>

<template>
  <Fieldset.Root v-bind="$props">
    <Fieldset.Legend>Legend</Fieldset.Legend>
    <DatePicker.Root>
      <DatePicker.Label>Label</DatePicker.Label>
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Trigger>📅</DatePicker.Trigger>
      </DatePicker.Control>
    </DatePicker.Root>
  </Fieldset.Root>
</template>

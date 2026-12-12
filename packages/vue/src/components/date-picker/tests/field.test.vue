<script setup lang="ts">
import { DatePicker } from '@ark-ui/vue/date-picker'
import { Field, type FieldRootProps } from '@ark-ui/vue/field'

const props = defineProps<FieldRootProps>()
</script>

<template>
  <Field.Root v-bind="props">
    <Field.Label>Trip dates</Field.Label>
    <DatePicker.Root selection-mode="range">
      <DatePicker.Control>
        <DatePicker.Input :index="0" />
        <DatePicker.Input :index="1" />
        <DatePicker.Trigger>Open calendar</DatePicker.Trigger>
      </DatePicker.Control>
    </DatePicker.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
</template>

<script setup lang="ts">
import { DatePicker, type DatePickerRootProps } from '@ark-ui/vue/date-picker'
import { Field, type FieldRootProps } from '@ark-ui/vue/field'

defineProps<FieldRootProps & { datePickerProps?: Partial<DatePickerRootProps> }>()
</script>

<template>
  <Field.Root :disabled="disabled" :invalid="invalid" :read-only="readOnly" :required="required">
    <Field.Label>Label</Field.Label>
    <DatePicker.Root v-bind="datePickerProps">
      <DatePicker.Control>
        <DatePicker.Input />
        <DatePicker.Input v-if="datePickerProps?.selectionMode === 'range'" :index="1" />
        <DatePicker.Trigger>📅</DatePicker.Trigger>
      </DatePicker.Control>
    </DatePicker.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
</template>

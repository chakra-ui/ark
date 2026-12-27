<script setup lang="ts">
import { DatePicker } from '@ark-ui/vue/date-picker'
import { Field } from '@ark-ui/vue/field'
</script>

<template>
  <Field.Root>
    <Field.Label>Trip</Field.Label>
    <Field.Item value="start">
      <Field.Label>Departure</Field.Label>
      <DatePicker.Root>
        <DatePicker.Input />
      </DatePicker.Root>
    </Field.Item>
  </Field.Root>
</template>

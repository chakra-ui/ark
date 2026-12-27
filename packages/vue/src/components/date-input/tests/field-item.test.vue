<script setup lang="ts">
import { DateInput } from '@ark-ui/vue/date-input'
import { Field } from '@ark-ui/vue/field'
</script>

<template>
  <Field.Root>
    <Field.Item value="start">
      <DateInput.Root>
        <DateInput.Label>Departure</DateInput.Label>
        <DateInput.SegmentGroup />
      </DateInput.Root>
    </Field.Item>
  </Field.Root>
</template>

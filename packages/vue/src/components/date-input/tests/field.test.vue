<script setup lang="ts">
import { DateInput } from '@ark-ui/vue/date-input'
import { Field, type FieldRootProps } from '@ark-ui/vue/field'

const props = defineProps<FieldRootProps>()
</script>

<template>
  <Field.Root v-bind="props">
    <Field.Label>Trip dates</Field.Label>
    <DateInput.Root selection-mode="range">
      <DateInput.Control>
        <DateInput.SegmentGroup :index="0">
          <DateInput.SegmentContext v-slot="segment">
            <DateInput.Segment :segment="segment" />
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
        <DateInput.SegmentGroup :index="1">
          <DateInput.SegmentContext v-slot="segment">
            <DateInput.Segment :segment="segment" />
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput :index="0" />
      <DateInput.HiddenInput :index="1" />
    </DateInput.Root>
    <Field.HelperText>Additional Info</Field.HelperText>
    <Field.ErrorText>Error Info</Field.ErrorText>
  </Field.Root>
</template>

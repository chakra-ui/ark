<script setup lang="ts">
import { DateInput } from '@ark-ui/vue/date-input'
import { Field } from '@ark-ui/vue/field'
import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'
</script>

<template>
  <Field.Root :class="field.Root">
    <Field.Label :class="field.Label">Trip dates</Field.Label>
    <DateInput.Root selection-mode="range" :class="styles.Root">
      <DateInput.Control :class="styles.Control">
        <DateInput.SegmentGroup :index="0" :class="styles.SegmentGroup">
          <DateInput.SegmentContext v-slot="segment">
            <DateInput.Segment :class="styles.Segment" :segment="segment" />
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
        <span>→</span>
        <DateInput.SegmentGroup :index="1" :class="styles.SegmentGroup">
          <DateInput.SegmentContext v-slot="segment">
            <DateInput.Segment :class="styles.Segment" :segment="segment" />
          </DateInput.SegmentContext>
        </DateInput.SegmentGroup>
      </DateInput.Control>
      <DateInput.HiddenInput :index="0" />
      <DateInput.HiddenInput :index="1" />
    </DateInput.Root>
    <Field.HelperText :class="field.HelperText">Pick the first and last day</Field.HelperText>
    <Field.ErrorText :class="field.ErrorText">Choose your trip dates</Field.ErrorText>
  </Field.Root>
</template>

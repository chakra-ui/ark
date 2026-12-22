<script setup lang="ts">
import { DateInput } from '@ark-ui/vue/date-input'
import { type DateValue, parseDate } from '@internationalized/date'
import field from 'styles/field.module.css'
import styles from 'styles/date-input.module.css'

const holidays: DateValue[] = [parseDate('2026-12-25'), parseDate('2027-01-01')]
const unavailable = [{ weekday: [0, 6] }, ...holidays]
</script>

<template>
  <DateInput.Root :class="styles.Root" :default-value="[parseDate('2026-12-24')]" :unavailable="unavailable">
    <DateInput.Label :class="styles.Label">Delivery date</DateInput.Label>
    <DateInput.Control :class="styles.Control">
      <DateInput.SegmentGroup :class="styles.SegmentGroup">
        <DateInput.SegmentContext v-slot="segment">
          <DateInput.Segment :class="styles.Segment" :segment="segment" />
        </DateInput.SegmentContext>
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
    <DateInput.Context v-slot="dateInput">
      <span v-if="dateInput.invalid" :class="field.ErrorText">We don’t deliver on weekends or public holidays.</span>
      <span v-else :class="field.HelperText">Weekdays only, excluding public holidays.</span>
    </DateInput.Context>
  </DateInput.Root>
</template>

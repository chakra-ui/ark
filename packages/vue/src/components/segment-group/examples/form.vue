<script setup lang="ts">
import { SegmentGroup } from '@ark-ui/vue/segment-group'
import { ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/segment-group.module.css'

const plans = {
  monthly: { label: 'Monthly', price: '$12', period: 'per month' },
  yearly: { label: 'Yearly', price: '$115', period: 'per year, save 20%' },
}

type Billing = keyof typeof plans

const billing = ref<Billing>('monthly')
const submitted = ref<string | null>(null)

const onSubmit = (event: Event) => {
  submitted.value = JSON.stringify(Object.fromEntries(new FormData(event.currentTarget as HTMLFormElement)))
}
</script>

<template>
  <form :class="styles.Plan" @submit.prevent="onSubmit">
    <SegmentGroup.Root
      :class="styles.Root"
      name="billing"
      :model-value="billing"
      @update:model-value="(value) => (billing = value as Billing)"
    >
      <SegmentGroup.Label :class="styles.Label">Billing period</SegmentGroup.Label>
      <SegmentGroup.Indicator :class="styles.Indicator" />
      <SegmentGroup.Item v-for="(plan, value) in plans" :key="value" :class="styles.Item" :value="value">
        <SegmentGroup.ItemText :class="styles.ItemText">{{ plan.label }}</SegmentGroup.ItemText>
      </SegmentGroup.Item>
      <SegmentGroup.HiddenInput />
    </SegmentGroup.Root>

    <p :class="styles.Price">
      <strong>{{ plans[billing].price }}</strong>
      {{ plans[billing].period }}
    </p>

    <button :class="button.Root" data-variant="solid" type="submit">Upgrade to Pro</button>
    <output v-if="submitted">{{ submitted }}</output>
  </form>
</template>

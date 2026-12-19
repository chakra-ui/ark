<script setup lang="ts">
import { NumberInput } from '@ark-ui/vue/number-input'
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-vue-next'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/number-input.module.css'

const pricePerSeat = 12
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

const seats = ref<number | null>(5)

const total = computed(() => (seats.value === null ? '—' : currency.format(seats.value * pricePerSeat)))
</script>

<template>
  <div class="stack">
    <NumberInput.Root :class="styles.Root" :min="1" :max="50" v-model="seats">
      <NumberInput.Label :class="styles.Label">Seats</NumberInput.Label>
      <NumberInput.Control :class="styles.Control">
        <NumberInput.Input :class="styles.Input" />
        <div :class="styles.TriggerGroup">
          <NumberInput.IncrementTrigger :class="styles.IncrementTrigger">
            <ChevronUpIcon />
          </NumberInput.IncrementTrigger>
          <NumberInput.DecrementTrigger :class="styles.DecrementTrigger">
            <ChevronDownIcon />
          </NumberInput.DecrementTrigger>
        </div>
      </NumberInput.Control>
    </NumberInput.Root>
    <output>Monthly total: {{ total }}</output>
    <button type="button" :class="button.Root" @click="seats = 5">Reset to 5 seats</button>
  </div>
</template>

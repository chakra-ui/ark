<script setup lang="ts">
import { RadioGroup } from '@ark-ui/vue/radio-group'
import styles from 'styles/radio-group.module.css'

const cycles = ['Monthly', 'Yearly']
</script>

<template>
  <RadioGroup.Root :class="styles.Root" default-value="yearly" read-only>
    <RadioGroup.Label :class="styles.Label">Billing cycle (set by your admin)</RadioGroup.Label>
    <RadioGroup.Item v-for="cycle in cycles" :key="cycle" :class="styles.Item" :value="cycle.toLowerCase()">
      <RadioGroup.ItemControl :class="styles.ItemControl" />
      <RadioGroup.ItemText :class="styles.ItemText">{{ cycle }}</RadioGroup.ItemText>
      <RadioGroup.ItemHiddenInput />
    </RadioGroup.Item>
  </RadioGroup.Root>
</template>

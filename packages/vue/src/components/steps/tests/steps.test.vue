<script setup lang="ts">
import { Steps, type StepsRootEmits } from '@ark-ui/vue/steps'
import { useForwardPropsEmits } from '@ark-ui/vue'

const props = defineProps<{ defaultValue?: string; linear?: boolean }>()
const emits = defineEmits<StepsRootEmits>()
const localProps = useForwardPropsEmits(props, emits)

const items = [
  { value: 'first', title: 'First', description: 'Contact Info' },
  { value: 'second', title: 'Second', description: 'Date & Time' },
  { value: 'third', title: 'Third', description: 'Select Rooms' },
]
</script>

<template>
  <Steps.Root :items="items" v-bind="localProps">
    <Steps.List>
      <Steps.Item v-for="(item, index) in items" :key="item.value" :value="item.value">
        <Steps.Trigger>
          <Steps.Indicator>{{ index + 1 }}</Steps.Indicator>
          <span>{{ item.title }}</span>
        </Steps.Trigger>
        <Steps.Separator />
      </Steps.Item>
    </Steps.List>
    <Steps.Content v-for="item in items" :key="item.value" :value="item.value">
      {{ item.title }} - {{ item.description }}
    </Steps.Content>
    <Steps.CompletedContent>Steps Complete</Steps.CompletedContent>
    <Steps.PrevTrigger>Back</Steps.PrevTrigger>
    <Steps.NextTrigger>Next</Steps.NextTrigger>
  </Steps.Root>
</template>

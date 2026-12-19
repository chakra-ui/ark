<script setup lang="ts">
import { Steps } from '@ark-ui/vue/steps'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import styles from 'styles/steps.module.css'

const usage = ref<'solo' | 'team'>('team')

const items = computed(() => [
  { value: 'usage', title: 'Usage' },
  { value: 'invite', title: 'Invite team', hidden: usage.value === 'solo' },
  { value: 'finish', title: 'Finish' },
])
</script>

<template>
  <Steps.Root :class="styles.Root" :items="items">
    <Steps.Context v-slot="steps">
      <Steps.List :class="styles.List">
        <Steps.Item v-for="(item, index) in steps.items" :key="item.value" :class="styles.Item" :value="item.value">
          <Steps.Trigger :class="styles.Trigger">
            <Steps.Indicator :class="styles.Indicator">{{ index + 1 }}</Steps.Indicator>
            <span>{{ item.title }}</span>
          </Steps.Trigger>
          <Steps.Separator :class="styles.Separator" />
        </Steps.Item>
      </Steps.List>
    </Steps.Context>

    <Steps.Content :class="styles.Content" value="usage">
      <label>
        <input v-model="usage" type="radio" name="usage" value="team" />
        With my team
      </label>
      <label>
        <input v-model="usage" type="radio" name="usage" value="solo" />
        Just me
      </label>
    </Steps.Content>

    <Steps.Content :class="styles.Content" value="invite">Invite teammates by email.</Steps.Content>

    <Steps.Content :class="styles.Content" value="finish">You're all set.</Steps.Content>

    <Steps.CompletedContent :class="styles.CompletedContent">Setup complete.</Steps.CompletedContent>

    <div :class="styles.Actions">
      <Steps.PrevTrigger :class="button.Root">Back</Steps.PrevTrigger>
      <Steps.NextTrigger :class="button.Root" data-variant="solid">Next</Steps.NextTrigger>
    </div>
  </Steps.Root>
</template>

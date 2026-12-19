<script setup lang="ts">
import { Steps, type StepsNavigationBlockedDetails } from '@ark-ui/vue/steps'
import { useTimeout } from '@ark-ui/vue/timers'
import { computed, ref } from 'vue'
import button from 'styles/button.module.css'
import field from 'styles/field.module.css'
import styles from 'styles/steps.module.css'

const name = ref('')
const region = ref('')
const touched = ref<string[]>([])
const status = ref<'idle' | 'saving' | 'saved'>('idle')
const timeout = useTimeout()

const createProject = () => {
  status.value = 'saving'
  timeout.start(800, () => {
    status.value = 'saved'
  })
}

const errors = computed<Record<string, string | undefined>>(() => ({
  details: name.value.trim().length < 3 ? 'Name must be at least 3 characters' : undefined,
  region: region.value ? undefined : 'Pick a region',
}))

const items = computed(() => [
  { value: 'details', title: 'Details', invalid: !!errors.value.details },
  { value: 'region', title: 'Region', invalid: !!errors.value.region },
  { value: 'review', title: 'Review' },
])

const showError = (value: string) => touched.value.includes(value) && errors.value[value]

const onNavigationBlocked = (details: StepsNavigationBlockedDetails) => {
  if (details.reason === 'invalid' && details.blockedBy) touched.value = [...touched.value, details.blockedBy]
}
</script>

<template>
  <Steps.Root
    :class="styles.Root"
    :items="items"
    linear
    @complete="createProject"
    @navigation-blocked="onNavigationBlocked"
  >
    <Steps.List :class="styles.List">
      <Steps.Item v-for="(item, index) in items" :key="item.value" :class="styles.Item" :value="item.value">
        <Steps.Trigger :class="styles.Trigger">
          <Steps.Indicator :class="styles.Indicator">{{ showError(item.value) ? '!' : index + 1 }}</Steps.Indicator>
          <span>{{ item.title }}</span>
        </Steps.Trigger>
        <Steps.Separator :class="styles.Separator" />
      </Steps.Item>
    </Steps.List>

    <Steps.Content :class="styles.Content" value="details">
      <div :class="field.Root" :data-invalid="showError('details') ? '' : undefined">
        <label :class="field.Label" for="project-name">Project name</label>
        <input id="project-name" v-model="name" :class="field.Input" />
        <span v-if="showError('details')" :class="field.ErrorText">{{ errors.details }}</span>
      </div>
    </Steps.Content>

    <Steps.Content :class="styles.Content" value="region">
      <div :class="field.Root" :data-invalid="showError('region') ? '' : undefined">
        <label :class="field.Label" for="project-region">Region</label>
        <select id="project-region" v-model="region" :class="field.Select">
          <option value="">Select a region</option>
          <option value="us-east">US East</option>
          <option value="eu-west">EU West</option>
        </select>
        <span v-if="showError('region')" :class="field.ErrorText">{{ errors.region }}</span>
      </div>
    </Steps.Content>

    <Steps.Content :class="styles.Content" value="review">
      Create
      <strong>{{ name }}</strong>
      in {{ region }}.
    </Steps.Content>

    <Steps.CompletedContent :class="styles.CompletedContent">
      {{ status === 'saved' ? 'Project created.' : 'Creating project...' }}
    </Steps.CompletedContent>

    <div :class="styles.Actions">
      <Steps.PrevTrigger :class="button.Root">Back</Steps.PrevTrigger>
      <Steps.NextTrigger :class="button.Root" data-variant="solid">Next</Steps.NextTrigger>
    </div>
  </Steps.Root>
</template>

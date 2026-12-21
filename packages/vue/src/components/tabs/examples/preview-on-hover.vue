<script setup lang="ts">
import { Tabs } from '@ark-ui/vue/tabs'
import styles from 'styles/tabs.module.css'

const sections = [
  { value: 'overview', label: 'Overview', body: 'Readme, recent releases and contributors.' },
  { value: 'issues', label: 'Issues', body: '12 open issues, 3 labeled as bugs.' },
  { value: 'pulls', label: 'Pull requests', body: '4 open pull requests waiting for review.' },
  { value: 'settings', label: 'Settings', body: 'Branch rules, webhooks and access.' },
]
</script>

<template>
  <Tabs.Root :class="styles.Root" default-value="overview" preview-on-hover>
    <Tabs.List :class="styles.List">
      <Tabs.Trigger
        v-for="section in sections"
        :key="section.value"
        :class="styles.TriggerIndicator"
        :value="section.value"
      >
        {{ section.label }}
      </Tabs.Trigger>
      <Tabs.Indicator :class="styles.Indicator" />
    </Tabs.List>
    <Tabs.Content v-for="section in sections" :key="section.value" :class="styles.Content" :value="section.value">
      {{ section.body }}
    </Tabs.Content>
  </Tabs.Root>
</template>

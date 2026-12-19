<script setup lang="ts">
import { Tabs } from '@ark-ui/vue/tabs'
import styles from 'styles/tabs.module.css'

const items = [
  { value: 'overview', label: 'Overview', content: 'A quick summary of your project and its recent activity.' },
  { value: 'activity', label: 'Activity', content: 'Commits, comments and reviews from the last 30 days.' },
  { value: 'settings', label: 'Settings', content: 'Manage the project name, visibility and members.' },
]
</script>

<template>
  <Tabs.Root :class="styles.Root" default-value="overview">
    <Tabs.List :class="styles.List">
      <Tabs.Trigger v-for="item in items" :key="item.value" :class="styles.TriggerIndicator" :value="item.value">
        {{ item.label }}
      </Tabs.Trigger>
      <Tabs.Indicator :class="styles.Indicator" />
    </Tabs.List>
    <div :class="styles.Panels">
      <Tabs.Content v-for="item in items" :key="item.value" :class="styles.AnimatedContent" :value="item.value">
        {{ item.content }}
      </Tabs.Content>
    </div>
  </Tabs.Root>
</template>

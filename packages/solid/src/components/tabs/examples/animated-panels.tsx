import { Tabs } from '@ark-ui/solid/tabs'
import { For } from 'solid-js'
import styles from 'styles/tabs.module.css'

const items = [
  { value: 'overview', label: 'Overview', content: 'A quick summary of your project and its recent activity.' },
  { value: 'activity', label: 'Activity', content: 'Commits, comments and reviews from the last 30 days.' },
  { value: 'settings', label: 'Settings', content: 'Manage the project name, visibility and members.' },
]

export const AnimatedPanels = () => (
  <Tabs.Root class={styles.Root} defaultValue="overview">
    <Tabs.List class={styles.List}>
      <For each={items}>
        {(item) => (
          <Tabs.Trigger class={styles.TriggerIndicator} value={item.value}>
            {item.label}
          </Tabs.Trigger>
        )}
      </For>
      <Tabs.Indicator class={styles.Indicator} />
    </Tabs.List>
    <div class={styles.Panels}>
      <For each={items}>
        {(item) => (
          <Tabs.Content class={styles.AnimatedContent} value={item.value}>
            {item.content}
          </Tabs.Content>
        )}
      </For>
    </div>
  </Tabs.Root>
)

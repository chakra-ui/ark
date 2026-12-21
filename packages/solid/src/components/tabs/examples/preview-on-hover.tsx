import { Tabs } from '@ark-ui/solid/tabs'
import { For } from 'solid-js'
import styles from 'styles/tabs.module.css'

const sections = [
  { value: 'overview', label: 'Overview', body: 'Readme, recent releases and contributors.' },
  { value: 'issues', label: 'Issues', body: '12 open issues, 3 labeled as bugs.' },
  { value: 'pulls', label: 'Pull requests', body: '4 open pull requests waiting for review.' },
  { value: 'settings', label: 'Settings', body: 'Branch rules, webhooks and access.' },
]

export const PreviewOnHover = () => (
  <Tabs.Root class={styles.Root} defaultValue="overview" previewOnHover>
    <Tabs.List class={styles.List}>
      <For each={sections}>
        {(section) => (
          <Tabs.Trigger class={styles.TriggerIndicator} value={section.value}>
            {section.label}
          </Tabs.Trigger>
        )}
      </For>
      <Tabs.Indicator class={styles.Indicator} />
    </Tabs.List>
    <For each={sections}>
      {(section) => (
        <Tabs.Content class={styles.Content} value={section.value}>
          {section.body}
        </Tabs.Content>
      )}
    </For>
  </Tabs.Root>
)

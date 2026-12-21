import { Tabs } from '@ark-ui/react/tabs'
import styles from 'styles/tabs.module.css'

const sections = [
  { value: 'overview', label: 'Overview', body: 'Readme, recent releases and contributors.' },
  { value: 'issues', label: 'Issues', body: '12 open issues, 3 labeled as bugs.' },
  { value: 'pulls', label: 'Pull requests', body: '4 open pull requests waiting for review.' },
  { value: 'settings', label: 'Settings', body: 'Branch rules, webhooks and access.' },
]

export const PreviewOnHover = () => (
  <Tabs.Root className={styles.Root} defaultValue="overview" previewOnHover>
    <Tabs.List className={styles.List}>
      {sections.map((section) => (
        <Tabs.Trigger key={section.value} className={styles.TriggerIndicator} value={section.value}>
          {section.label}
        </Tabs.Trigger>
      ))}
      <Tabs.Indicator className={styles.Indicator} />
    </Tabs.List>
    {sections.map((section) => (
      <Tabs.Content key={section.value} className={styles.Content} value={section.value}>
        {section.body}
      </Tabs.Content>
    ))}
  </Tabs.Root>
)

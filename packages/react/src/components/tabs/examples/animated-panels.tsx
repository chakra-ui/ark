import { Tabs } from '@ark-ui/react/tabs'
import styles from 'styles/tabs.module.css'

const items = [
  { value: 'overview', label: 'Overview', content: 'A quick summary of your project and its recent activity.' },
  { value: 'activity', label: 'Activity', content: 'Commits, comments and reviews from the last 30 days.' },
  { value: 'settings', label: 'Settings', content: 'Manage the project name, visibility and members.' },
]

export const AnimatedPanels = () => (
  <Tabs.Root className={styles.Root} defaultValue="overview">
    <Tabs.List className={styles.List}>
      {items.map((item) => (
        <Tabs.Trigger key={item.value} className={styles.TriggerIndicator} value={item.value}>
          {item.label}
        </Tabs.Trigger>
      ))}
      <Tabs.Indicator className={styles.Indicator} />
    </Tabs.List>
    <div className={styles.Panels}>
      {items.map((item) => (
        <Tabs.Content key={item.value} className={styles.AnimatedContent} value={item.value}>
          {item.content}
        </Tabs.Content>
      ))}
    </div>
  </Tabs.Root>
)

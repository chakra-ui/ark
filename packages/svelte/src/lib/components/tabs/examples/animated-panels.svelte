<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'
  import styles from 'styles/tabs.module.css'

  const items = [
    { value: 'overview', label: 'Overview', content: 'A quick summary of your project and its recent activity.' },
    { value: 'activity', label: 'Activity', content: 'Commits, comments and reviews from the last 30 days.' },
    { value: 'settings', label: 'Settings', content: 'Manage the project name, visibility and members.' },
  ]
</script>

<Tabs.Root class={styles.Root} defaultValue="overview">
  <Tabs.List class={styles.List}>
    {#each items as item (item.value)}
      <Tabs.Trigger class={styles.TriggerIndicator} value={item.value}>{item.label}</Tabs.Trigger>
    {/each}
    <Tabs.Indicator class={styles.Indicator} />
  </Tabs.List>
  <div class={styles.Panels}>
    {#each items as item (item.value)}
      <Tabs.Content class={styles.AnimatedContent} value={item.value}>{item.content}</Tabs.Content>
    {/each}
  </div>
</Tabs.Root>

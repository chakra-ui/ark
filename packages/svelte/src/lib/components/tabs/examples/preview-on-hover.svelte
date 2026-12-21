<script lang="ts">
  import { Tabs } from '@ark-ui/svelte/tabs'
  import styles from 'styles/tabs.module.css'

  const sections = [
    { value: 'overview', label: 'Overview', body: 'Readme, recent releases and contributors.' },
    { value: 'issues', label: 'Issues', body: '12 open issues, 3 labeled as bugs.' },
    { value: 'pulls', label: 'Pull requests', body: '4 open pull requests waiting for review.' },
    { value: 'settings', label: 'Settings', body: 'Branch rules, webhooks and access.' },
  ]
</script>

<Tabs.Root class={styles.Root} defaultValue="overview" previewOnHover>
  <Tabs.List class={styles.List}>
    {#each sections as section (section.value)}
      <Tabs.Trigger class={styles.TriggerIndicator} value={section.value}>{section.label}</Tabs.Trigger>
    {/each}
    <Tabs.Indicator class={styles.Indicator} />
  </Tabs.List>
  {#each sections as section (section.value)}
    <Tabs.Content class={styles.Content} value={section.value}>{section.body}</Tabs.Content>
  {/each}
</Tabs.Root>

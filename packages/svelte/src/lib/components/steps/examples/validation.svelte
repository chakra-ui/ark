<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'
  import { useTimeout } from '@ark-ui/svelte/timers'
  import button from 'styles/button.module.css'
  import field from 'styles/field.module.css'
  import styles from 'styles/steps.module.css'

  let name = $state('')
  let region = $state('')
  let touched = $state<string[]>([])
  let status = $state<'idle' | 'saving' | 'saved'>('idle')
  const timeout = useTimeout()

  const createProject = () => {
    status = 'saving'
    timeout.start(800, () => (status = 'saved'))
  }

  const errors = $derived<Record<string, string | undefined>>({
    details: name.trim().length < 3 ? 'Name must be at least 3 characters' : undefined,
    region: region ? undefined : 'Pick a region',
  })

  const items = $derived([
    { value: 'details', title: 'Details', invalid: !!errors.details },
    { value: 'region', title: 'Region', invalid: !!errors.region },
    { value: 'review', title: 'Review' },
  ])

  const showError = (value: string) => touched.includes(value) && errors[value]
</script>

<Steps.Root
  class={styles.Root}
  {items}
  linear
  onComplete={createProject}
  onNavigationBlocked={(e) => {
    if (e.reason === 'invalid' && e.blockedBy) touched = [...touched, e.blockedBy]
  }}
>
  <Steps.List class={styles.List}>
    {#each items as item, index (item.value)}
      <Steps.Item class={styles.Item} value={item.value}>
        <Steps.Trigger class={styles.Trigger}>
          <Steps.Indicator class={styles.Indicator}>{showError(item.value) ? '!' : index + 1}</Steps.Indicator>
          <span>{item.title}</span>
        </Steps.Trigger>
        <Steps.Separator class={styles.Separator} />
      </Steps.Item>
    {/each}
  </Steps.List>

  <Steps.Content class={styles.Content} value="details">
    <div class={field.Root} data-invalid={showError('details') ? '' : undefined}>
      <label class={field.Label} for="project-name">Project name</label>
      <input id="project-name" class={field.Input} bind:value={name} />
      {#if showError('details')}
        <span class={field.ErrorText}>{errors.details}</span>
      {/if}
    </div>
  </Steps.Content>

  <Steps.Content class={styles.Content} value="region">
    <div class={field.Root} data-invalid={showError('region') ? '' : undefined}>
      <label class={field.Label} for="project-region">Region</label>
      <select id="project-region" class={field.Select} bind:value={region}>
        <option value="">Select a region</option>
        <option value="us-east">US East</option>
        <option value="eu-west">EU West</option>
      </select>
      {#if showError('region')}
        <span class={field.ErrorText}>{errors.region}</span>
      {/if}
    </div>
  </Steps.Content>

  <Steps.Content class={styles.Content} value="review">
    Create <strong>{name}</strong>
    in {region}.
  </Steps.Content>

  <Steps.CompletedContent class={styles.CompletedContent}>
    {status === 'saved' ? 'Project created.' : 'Creating project...'}
  </Steps.CompletedContent>

  <div class={styles.Actions}>
    <Steps.PrevTrigger class={button.Root}>Back</Steps.PrevTrigger>
    <Steps.NextTrigger class={button.Root} data-variant="solid">Next</Steps.NextTrigger>
  </div>
</Steps.Root>

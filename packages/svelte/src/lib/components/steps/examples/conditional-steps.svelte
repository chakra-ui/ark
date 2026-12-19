<script lang="ts">
  import { Steps } from '@ark-ui/svelte/steps'
  import button from 'styles/button.module.css'
  import styles from 'styles/steps.module.css'

  let usage = $state<'solo' | 'team'>('team')

  const items = $derived([
    { value: 'usage', title: 'Usage' },
    { value: 'invite', title: 'Invite team', hidden: usage === 'solo' },
    { value: 'finish', title: 'Finish' },
  ])
</script>

<Steps.Root class={styles.Root} {items}>
  <Steps.Context>
    {#snippet render(steps)}
      <Steps.List class={styles.List}>
        {#each steps().items as item, index (item.value)}
          <Steps.Item class={styles.Item} value={item.value}>
            <Steps.Trigger class={styles.Trigger}>
              <Steps.Indicator class={styles.Indicator}>{index + 1}</Steps.Indicator>
              <span>{item.title}</span>
            </Steps.Trigger>
            <Steps.Separator class={styles.Separator} />
          </Steps.Item>
        {/each}
      </Steps.List>
    {/snippet}
  </Steps.Context>

  <Steps.Content class={styles.Content} value="usage">
    <label>
      <input type="radio" name="usage" bind:group={usage} value="team" />
      With my team
    </label>
    <label>
      <input type="radio" name="usage" bind:group={usage} value="solo" />
      Just me
    </label>
  </Steps.Content>

  <Steps.Content class={styles.Content} value="invite">Invite teammates by email.</Steps.Content>

  <Steps.Content class={styles.Content} value="finish">You're all set.</Steps.Content>

  <Steps.CompletedContent class={styles.CompletedContent}>Setup complete.</Steps.CompletedContent>

  <div class={styles.Actions}>
    <Steps.PrevTrigger class={button.Root}>Back</Steps.PrevTrigger>
    <Steps.NextTrigger class={button.Root} data-variant="solid">Next</Steps.NextTrigger>
  </div>
</Steps.Root>

<script lang="ts">
  import { Combobox, useListCollection } from '@ark-ui/svelte/combobox'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-svelte'
  import styles from 'styles/combobox.module.css'

  const labels = [
    { label: 'bug', value: 'bug' },
    { label: 'feature', value: 'feature' },
    { label: 'docs', value: 'docs' },
    { label: 'docs: examples', value: 'docs-examples' },
    { label: 'performance', value: 'performance' },
    { label: 'accessibility', value: 'accessibility' },
    { label: 'security', value: 'security' },
    { label: 'good first issue', value: 'good-first-issue' },
  ]

  let query = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter } = useListCollection({ initialItems: labels, filter: contains })

  const labelOf = (value: string) => labels.find((item) => item.value === value)?.label
</script>

<Combobox.Root
  class={styles.Root}
  {collection}
  onInputValueChange={(details) => {
    query = details.inputValue
    filter(details.inputValue)
  }}
  closeOnSelect={false}
  multiple
>
  <Combobox.Label class={styles.Label}>Labels</Combobox.Label>
  <Combobox.Context>
    {#snippet render(combobox)}
      <div class={styles.Tags}>
        {#if combobox().value.length === 0}
          <span class={styles.TagPlaceholder}>No labels</span>
        {/if}
        {#each combobox().value as value (value)}
          <span class={styles.Tag}>{labelOf(value)}</span>
        {/each}
      </div>
    {/snippet}
  </Combobox.Context>
  <Combobox.Control class={styles.Control}>
    <Combobox.Input class={styles.Input} placeholder="Filter labels" />
    <div class={styles.Indicators}>
      <Combobox.Trigger class={styles.Trigger}>
        <ChevronsUpDownIcon />
      </Combobox.Trigger>
    </div>
  </Combobox.Control>
  <Portal>
    <Combobox.Positioner class={styles.Positioner}>
      <Combobox.Content class={styles.Content}>
        <Combobox.Empty>
          <div class={styles.Empty}>No labels match</div>
        </Combobox.Empty>
        <Combobox.List class={styles.List}>
          <Combobox.SelectAll class={styles.SelectAll}>
            <span class={styles.SelectAllCheck}>
              <CheckIcon class={styles.CheckMark} />
              <MinusIcon class={styles.MixedMark} />
            </span>
            {query ? 'All matching labels' : 'All labels'}
          </Combobox.SelectAll>
          {#each collection().items as item (item.value)}
            <Combobox.Item class={styles.Item} {item}>
              <Combobox.ItemText class={styles.ItemText}>{item.label}</Combobox.ItemText>
              <Combobox.ItemIndicator class={styles.ItemIndicator}>
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          {/each}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Positioner>
  </Portal>
</Combobox.Root>

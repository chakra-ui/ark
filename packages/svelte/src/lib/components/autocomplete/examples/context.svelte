<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Extra Small', 'Small', 'Medium', 'Large', 'Extra Large'],
    filter: contains,
  })
</script>

<Autocomplete.Root class={styles.Root} {collection} onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>Size</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. Medium" />
  </Autocomplete.Control>
  <Autocomplete.Context>
    {#snippet render(autocomplete)}
      <output class={styles.Output}>
        {autocomplete().open ? `${autocomplete().collection.size} suggestions` : 'Closed'} · Highlighted:
        {autocomplete().highlightedValue ?? 'none'}
      </output>
    {/snippet}
  </Autocomplete.Context>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.List class={styles.List}>
          {#each collection().items as item (item)}
            <Autocomplete.Item class={styles.Item} {item}>
              <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

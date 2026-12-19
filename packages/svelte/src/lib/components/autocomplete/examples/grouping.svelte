<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const produce = [
    { label: 'Apple', value: 'apple', type: 'Fruits' },
    { label: 'Banana', value: 'banana', type: 'Fruits' },
    { label: 'Orange', value: 'orange', type: 'Fruits' },
    { label: 'Carrot', value: 'carrot', type: 'Vegetables' },
    { label: 'Lettuce', value: 'lettuce', type: 'Vegetables' },
    { label: 'Spinach', value: 'spinach', type: 'Vegetables' },
    { label: 'Basil', value: 'basil', type: 'Herbs' },
    { label: 'Mint', value: 'mint', type: 'Herbs' },
  ]

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: produce,
    filter: contains,
    groupBy: (item) => item.type,
  })
</script>

<Autocomplete.Root class={styles.Root} {collection} onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>Produce</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. Basil" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.Empty class={styles.Empty}>No produce found</Autocomplete.Empty>
        <Autocomplete.List class={styles.List}>
          {#each collection().group() as [type, group], index (type)}
            {#if index > 0}
              <Autocomplete.Separator class={styles.Separator} />
            {/if}
            <Autocomplete.ItemGroup class={styles.ItemGroup}>
              <Autocomplete.ItemGroupLabel class={styles.ItemGroupLabel}>{type}</Autocomplete.ItemGroupLabel>
              {#each group as item (item.value)}
                <Autocomplete.Item class={styles.Item} {item}>
                  <Autocomplete.ItemText class={styles.ItemText}>{item.label}</Autocomplete.ItemText>
                </Autocomplete.Item>
              {/each}
            </Autocomplete.ItemGroup>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

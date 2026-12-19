<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const LIMIT = 5

  const cities = [
    'Austin',
    'Boston',
    'Charlotte',
    'Chicago',
    'Columbus',
    'Dallas',
    'Denver',
    'Fort Worth',
    'Houston',
    'Indianapolis',
    'Jacksonville',
    'Los Angeles',
    'New York',
    'Philadelphia',
    'Phoenix',
    'San Antonio',
    'San Diego',
    'San Francisco',
    'San Jose',
    'Seattle',
  ]

  let value = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: cities,
    limit: LIMIT,
    filter: contains,
  })

  const matches = $derived(cities.filter((city) => contains(city, value)).length)
  const hidden = $derived(matches - collection().size)
</script>

<Autocomplete.Root class={styles.Root} {collection} bind:value onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>City</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. San" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.Empty class={styles.Empty}>No cities found</Autocomplete.Empty>
        <Autocomplete.List class={styles.List}>
          {#each collection().items as item (item)}
            <Autocomplete.Item class={styles.Item} {item}>
              <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
        <Autocomplete.Status class={styles.Status}>
          {#if hidden > 0}{hidden} more {hidden === 1 ? 'city' : 'cities'}. Keep typing to narrow it down.{/if}
        </Autocomplete.Status>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

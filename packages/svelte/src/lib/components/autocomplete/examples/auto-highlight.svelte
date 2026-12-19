<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Amsterdam', 'Athens', 'Barcelona', 'Berlin', 'Brussels', 'Budapest', 'Lisbon', 'London'],
    filter: contains,
  })
</script>

<Autocomplete.Root class={styles.Root} {collection} autoHighlight onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>City</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="Type, then press Enter" />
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
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

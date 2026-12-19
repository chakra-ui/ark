<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { Highlight } from '@ark-ui/svelte/highlight'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Alice Williams', 'Bob Johnson', 'Charlie Brown', 'Diana Ross', 'Jane Doe', 'John Smith'],
    filter: contains,
  })
</script>

<Autocomplete.Root class={styles.Root} {collection} onValueChange={(details) => filter(details.value)}>
  <Autocomplete.Label class={styles.Label}>Assignee</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. John" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.Empty class={styles.Empty}>No people found</Autocomplete.Empty>
        <Autocomplete.List class={styles.List}>
          {#each collection().items as item (item)}
            <Autocomplete.Item class={styles.Item} {item}>
              <Autocomplete.ItemText class={styles.ItemText}>
                <Autocomplete.Context>
                  {#snippet render(autocomplete)}
                    <Highlight text={item} query={autocomplete().value} ignoreCase />
                  {/snippet}
                </Autocomplete.Context>
              </Autocomplete.ItemText>
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

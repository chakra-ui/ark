<script lang="ts">
  import { Autocomplete, useAutocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/autocomplete.module.css'

  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Designer', 'Developer', 'Engineer', 'Manager', 'Product Owner', 'Researcher'],
    filter: contains,
  })

  const id = $props.id()
  const autocomplete = useAutocomplete({
    get collection() {
      return collection()
    },
    id,
    onValueChange(details) {
      filter(details.value)
    },
  })
</script>

<div class="stack">
  <div class="hstack">
    <button type="button" class={button.Root} onclick={() => autocomplete().focus()}>Focus</button>
    <button type="button" class={button.Root} onclick={() => autocomplete().clearValue()}>Clear</button>
  </div>
  <Autocomplete.RootProvider class={styles.Root} value={autocomplete}>
    <Autocomplete.Label class={styles.Label}>Job title</Autocomplete.Label>
    <Autocomplete.Control class={styles.Control}>
      <Autocomplete.Input class={styles.Input} placeholder="e.g. Designer" />
    </Autocomplete.Control>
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
  </Autocomplete.RootProvider>
</div>

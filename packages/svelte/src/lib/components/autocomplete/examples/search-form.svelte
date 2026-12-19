<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import button from 'styles/button.module.css'
  import styles from 'styles/autocomplete.module.css'

  let submitted = $state<string | null>(null)
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['accessibility', 'animation', 'composition', 'forms', 'styling', 'testing', 'theming'],
    filter: contains,
  })

  const handleSubmit = (event: SubmitEvent & { currentTarget: HTMLFormElement }) => {
    event.preventDefault()
    submitted = String(new FormData(event.currentTarget).get('q') ?? '')
  }
</script>

<div class="stack">
  <form class={styles.Form} onsubmit={handleSubmit}>
    <Autocomplete.Root
      class={styles.Root}
      {collection}
      name="q"
      submitOnSelect
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label class={styles.Label}>Search guides</Autocomplete.Label>
      <Autocomplete.Control class={styles.Control}>
        <Autocomplete.Input class={styles.Input} type="search" placeholder="e.g. forms" />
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
    </Autocomplete.Root>
    <button type="submit" class={button.Root}>Search</button>
  </form>
  <output class={styles.Output}>Searched for: {submitted ?? 'nothing yet'}</output>
</div>

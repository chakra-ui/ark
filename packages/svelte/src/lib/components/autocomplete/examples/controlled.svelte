<script lang="ts">
  import { Autocomplete, useListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import { XIcon } from 'lucide-svelte'
  import button from 'styles/button.module.css'
  import styles from 'styles/autocomplete.module.css'

  const languages = ['Go', 'JavaScript', 'Kotlin', 'Python', 'Ruby', 'Rust', 'Swift', 'TypeScript']

  let value = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: languages,
    filter: contains,
  })

  const updateValue = (nextValue: string) => {
    value = nextValue
    filter(nextValue)
  }
</script>

<div class="stack">
  <Autocomplete.Root class={styles.Root} {collection} bind:value onValueChange={(details) => filter(details.value)}>
    <Autocomplete.Label class={styles.Label}>Language</Autocomplete.Label>
    <Autocomplete.Control class={styles.Control}>
      <Autocomplete.Input class={styles.Input} placeholder="e.g. Rust" />
      <div class={styles.Indicators}>
        <Autocomplete.ClearTrigger class={styles.ClearTrigger}>
          <XIcon />
        </Autocomplete.ClearTrigger>
      </div>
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
  <output class={styles.Output}>Value: {value || 'empty'}</output>
  <button type="button" class={button.Root} onclick={() => updateValue('TypeScript')}>Set to TypeScript</button>
</div>

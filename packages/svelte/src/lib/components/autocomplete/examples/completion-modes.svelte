<script lang="ts">
  import { Autocomplete, createListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import styles from 'styles/autocomplete.module.css'

  const modes: Autocomplete.Mode[] = ['list', 'both', 'inline', 'none']

  const states = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware']

  let mode = $state<Autocomplete.Mode>('both')
  let value = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const filtered = $derived(mode === 'list' || mode === 'both')
  const collection = $derived(
    createListCollection({
      items: filtered ? states.filter((state) => contains(state, value)) : states,
    }),
  )
</script>

<div class="stack">
  <fieldset class="hstack">
    <legend class={styles.Label}>Mode</legend>
    {#each modes as item (item)}
      <label class="hstack">
        <input type="radio" name="mode" value={item} checked={mode === item} onchange={() => (mode = item)} />
        {item}
      </label>
    {/each}
  </fieldset>
  <Autocomplete.Root class={styles.Root} {collection} {mode} bind:value>
    <Autocomplete.Label class={styles.Label}>State</Autocomplete.Label>
    <Autocomplete.Control class={styles.Control}>
      <Autocomplete.Input class={styles.Input} placeholder="Type a, then use the arrow keys" />
    </Autocomplete.Control>
    <Portal>
      <Autocomplete.Positioner class={styles.Positioner}>
        <Autocomplete.Content class={styles.Content}>
          <Autocomplete.List class={styles.List}>
            {#each collection.items as item (item)}
              <Autocomplete.Item class={styles.Item} {item}>
                <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
              </Autocomplete.Item>
            {/each}
          </Autocomplete.List>
        </Autocomplete.Content>
      </Autocomplete.Positioner>
    </Portal>
  </Autocomplete.Root>
</div>

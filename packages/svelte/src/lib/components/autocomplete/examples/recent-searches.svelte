<script lang="ts">
  import { Autocomplete, createListCollection } from '@ark-ui/svelte/autocomplete'
  import { useFilter } from '@ark-ui/svelte/locale'
  import { Portal } from '@ark-ui/svelte/portal'
  import { HistoryIcon, SearchIcon } from 'lucide-svelte'
  import styles from 'styles/autocomplete.module.css'

  const recent = ['react hooks', 'tailwind grid', 'web components']
  const topics = [...recent, 'react server components', 'tailwind colors', 'vue router', 'web vitals']

  let value = $state('')
  const { contains } = useFilter({ sensitivity: 'base' })

  const showRecent = $derived(value.trim() === '')
  const collection = $derived(
    createListCollection({
      items: showRecent ? recent : topics.filter((topic) => contains(topic, value)),
    }),
  )
</script>

<Autocomplete.Root class={styles.Root} {collection} openOnClick bind:value>
  <Autocomplete.Label class={styles.Label}>Search docs</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} type="search" placeholder="Search docs" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.Empty class={styles.Empty}>No topics found</Autocomplete.Empty>
        <Autocomplete.List class={styles.List}>
          <Autocomplete.ItemGroup class={styles.ItemGroup}>
            <Autocomplete.ItemGroupLabel class={styles.ItemGroupLabel}>
              {showRecent ? 'Recent searches' : 'Topics'}
            </Autocomplete.ItemGroupLabel>
            {#each collection.items as item (item)}
              <Autocomplete.Item class={styles.Item} {item}>
                {#if showRecent}
                  <HistoryIcon />
                {:else}
                  <SearchIcon />
                {/if}
                <Autocomplete.ItemText class={styles.ItemText}>{item}</Autocomplete.ItemText>
              </Autocomplete.Item>
            {/each}
          </Autocomplete.ItemGroup>
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

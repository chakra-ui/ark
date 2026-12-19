<script lang="ts">
  import { Autocomplete, createListCollection } from '@ark-ui/svelte/autocomplete'
  import { useAsyncList } from '@ark-ui/svelte/collection'
  import { Portal } from '@ark-ui/svelte/portal'
  import { LoaderIcon } from 'lucide-svelte'
  import styles from 'styles/autocomplete.module.css'

  interface Package {
    name: string
    description: string
  }

  const packages: Package[] = [
    { name: 'react', description: 'Library for building user interfaces' },
    { name: 'react-dom', description: 'React package for working with the DOM' },
    { name: 'react-router', description: 'Declarative routing for React' },
    { name: 'redux', description: 'Predictable state container' },
    { name: 'solid-js', description: 'Fine-grained reactive UI library' },
    { name: 'svelte', description: 'Cybernetically enhanced web apps' },
    { name: 'vite', description: 'Next generation frontend tooling' },
    { name: 'vitest', description: 'Vite-native testing framework' },
    { name: 'vue', description: 'Progressive JavaScript framework' },
    { name: 'vue-router', description: 'Official router for Vue' },
    { name: 'zod', description: 'TypeScript-first schema validation' },
  ]

  const list = useAsyncList<Package>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: packages.filter((pkg) => pkg.name.includes(query)) }
    },
  })

  const collection = $derived(
    createListCollection({
      items: list().items,
      itemToString: (item) => item.name,
      itemToValue: (item) => item.name,
    }),
  )

  const status = $derived.by(() => {
    if (list().isLoading) return 'Searching...'
    if (list().error) return list().error?.message
    if (list().items.length > 0) return null
    return list().filter ? 'No packages found' : 'Start typing to search packages'
  })

  const handleValueChange = (details: Autocomplete.ValueChangeDetails) => {
    if (details.reason !== 'input-change') return
    list().setFilter(details.value)
  }
</script>

<Autocomplete.Root
  class={styles.Root}
  {collection}
  loading={list().isLoading}
  openOnChange
  onValueChange={handleValueChange}
>
  <Autocomplete.Label class={styles.Label}>Package</Autocomplete.Label>
  <Autocomplete.Control class={styles.Control}>
    <Autocomplete.Input class={styles.Input} placeholder="e.g. react" />
  </Autocomplete.Control>
  <Portal>
    <Autocomplete.Positioner class={styles.Positioner}>
      <Autocomplete.Content class={styles.Content}>
        <Autocomplete.Status>
          {#if status}
            <div class={styles.Status}>
              {#if list().isLoading}
                <LoaderIcon class={styles.Spinner} />
              {/if}
              <span>{status}</span>
            </div>
          {/if}
        </Autocomplete.Status>
        <Autocomplete.List class={styles.List}>
          {#each collection.items as pkg (pkg.name)}
            <Autocomplete.Item class={styles.Item} item={pkg}>
              <Autocomplete.ItemText class={styles.ItemText}>
                <span class={styles.ItemTitle}>{pkg.name}</span>
                <span class={styles.ItemSubtitle}>{pkg.description}</span>
              </Autocomplete.ItemText>
            </Autocomplete.Item>
          {/each}
        </Autocomplete.List>
      </Autocomplete.Content>
    </Autocomplete.Positioner>
  </Portal>
</Autocomplete.Root>

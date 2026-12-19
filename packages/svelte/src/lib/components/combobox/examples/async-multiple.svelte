<script lang="ts">
  import { useAsyncList } from '@ark-ui/svelte/collection'
  import { Combobox, createListCollection } from '@ark-ui/svelte/combobox'
  import { Portal } from '@ark-ui/svelte/portal'
  import { CheckIcon, LoaderIcon, XIcon } from 'lucide-svelte'
  import styles from 'styles/combobox.module.css'

  interface User {
    id: string
    name: string
    email: string
  }

  const users: User[] = [
    { id: 'ada', name: 'Ada Lovelace', email: 'ada@example.com' },
    { id: 'alan', name: 'Alan Turing', email: 'alan@example.com' },
    { id: 'barbara', name: 'Barbara Liskov', email: 'barbara@example.com' },
    { id: 'dennis', name: 'Dennis Ritchie', email: 'dennis@example.com' },
    { id: 'donald', name: 'Donald Knuth', email: 'donald@example.com' },
    { id: 'edsger', name: 'Edsger Dijkstra', email: 'edsger@example.com' },
    { id: 'grace', name: 'Grace Hopper', email: 'grace@example.com' },
    { id: 'katherine', name: 'Katherine Johnson', email: 'katherine@example.com' },
    { id: 'linus', name: 'Linus Torvalds', email: 'linus@example.com' },
    { id: 'margaret', name: 'Margaret Hamilton', email: 'margaret@example.com' },
  ]

  const list = useAsyncList<User>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: users.filter((user) => user.name.toLowerCase().includes(query)) }
    },
  })

  const collection = $derived(
    createListCollection({
      items: list().items,
      itemToString: (item) => item.name,
      itemToValue: (item) => item.id,
    }),
  )

  const status = $derived.by(() => {
    if (list().isLoading) return 'Searching...'
    if (list().items.length > 0) return null
    return list().filter ? 'No people found' : 'Type a name to search'
  })

  const handleInputChange = (details: Combobox.InputValueChangeDetails) => {
    if (details.reason !== 'input-change') return
    list().setFilter(details.inputValue)
  }
</script>

<Combobox.Root class={styles.Root} {collection} multiple onInputValueChange={handleInputChange}>
  <Combobox.Label class={styles.Label}>Reviewers</Combobox.Label>
  <Combobox.Control class={styles.ChipControl}>
    <Combobox.ChipGroup class={styles.ChipGroup}>
      <Combobox.Context>
        {#snippet render(combobox)}
          {@const selected = combobox().selectedItems as User[]}
          {#each selected as user (user.id)}
            <Combobox.Chip class={styles.Chip} item={user}>
              {user.name}
              <Combobox.ChipRemoveTrigger class={styles.ChipRemoveTrigger}>
                <XIcon />
              </Combobox.ChipRemoveTrigger>
            </Combobox.Chip>
          {/each}
        {/snippet}
      </Combobox.Context>
    </Combobox.ChipGroup>
    <Combobox.Input class={styles.ChipInput} placeholder="Search people" />
  </Combobox.Control>
  <Portal>
    <Combobox.Positioner class={styles.Positioner}>
      <Combobox.Content class={styles.Content}>
        <Combobox.Status>
          {#if status}
            <div class={styles.Status}>
              {#if list().isLoading}
                <LoaderIcon class={styles.Spinner} />
              {/if}
              <span>{status}</span>
            </div>
          {/if}
        </Combobox.Status>
        <Combobox.List class={styles.List}>
          {#each collection.items as user (user.id)}
            <Combobox.Item class={styles.Item} item={user}>
              <Combobox.ItemText class={styles.ItemText}>
                <span class={styles.ItemTitle}>{user.name}</span>
                <span class={styles.ItemSubtitle}>{user.email}</span>
              </Combobox.ItemText>
              <Combobox.ItemIndicator class={styles.ItemIndicator}>
                <CheckIcon />
              </Combobox.ItemIndicator>
            </Combobox.Item>
          {/each}
        </Combobox.List>
      </Combobox.Content>
    </Combobox.Positioner>
  </Portal>
</Combobox.Root>

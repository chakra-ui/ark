import { useAsyncList } from '@ark-ui/solid/collection'
import { Combobox, createListCollection } from '@ark-ui/solid/combobox'
import { CheckIcon, LoaderIcon, XIcon } from 'lucide-solid'
import { For, Show, createMemo } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/combobox.module.css'

interface User {
  id: string
  name: string
  email: string
}

export const AsyncMultiple = () => {
  const list = useAsyncList<User>({
    async load({ filter, signal }) {
      if (!filter) return { items: [] }
      await new Promise((resolve) => setTimeout(resolve, 400))
      if (signal?.aborted) return { items: [] }
      const query = filter.toLowerCase()
      return { items: users.filter((user) => user.name.toLowerCase().includes(query)) }
    },
  })

  const collection = createMemo(() =>
    createListCollection({
      items: list().items,
      itemToString: (item) => item.name,
      itemToValue: (item) => item.id,
    }),
  )

  const status = createMemo(() => {
    if (list().isLoading) return 'Searching...'
    if (list().items.length > 0) return null
    return list().filter ? 'No people found' : 'Type a name to search'
  })

  return (
    <Combobox.Root
      class={styles.Root}
      collection={collection()}
      multiple
      onInputValueChange={(details) => {
        if (details.reason !== 'input-change') return
        list().setFilter(details.inputValue)
      }}
    >
      <Combobox.Label class={styles.Label}>Reviewers</Combobox.Label>
      <Combobox.Control class={styles.ChipControl}>
        <Combobox.ChipGroup class={styles.ChipGroup}>
          <Combobox.Context>
            {(combobox) => (
              <For each={combobox().selectedItems as User[]}>
                {(user) => (
                  <Combobox.Chip class={styles.Chip} item={user}>
                    {user.name}
                    <Combobox.ChipRemoveTrigger class={styles.ChipRemoveTrigger}>
                      <XIcon />
                    </Combobox.ChipRemoveTrigger>
                  </Combobox.Chip>
                )}
              </For>
            )}
          </Combobox.Context>
        </Combobox.ChipGroup>
        <Combobox.Input class={styles.ChipInput} placeholder="Search people" />
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner class={styles.Positioner}>
          <Combobox.Content class={styles.Content}>
            <Combobox.Status>
              <Show when={status()}>
                <div class={styles.Status}>
                  <Show when={list().isLoading}>
                    <LoaderIcon class={styles.Spinner} />
                  </Show>
                  <span>{status()}</span>
                </div>
              </Show>
            </Combobox.Status>
            <Combobox.List class={styles.List}>
              <For each={collection().items}>
                {(user) => (
                  <Combobox.Item class={styles.Item} item={user}>
                    <Combobox.ItemText class={styles.ItemText}>
                      <span class={styles.ItemTitle}>{user.name}</span>
                      <span class={styles.ItemSubtitle}>{user.email}</span>
                    </Combobox.ItemText>
                    <Combobox.ItemIndicator class={styles.ItemIndicator}>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  )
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

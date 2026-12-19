import { useAsyncList } from '@ark-ui/react/collection'
import { Combobox, createListCollection } from '@ark-ui/react/combobox'
import { Portal } from '@ark-ui/react/portal'
import { CheckIcon, LoaderIcon, XIcon } from 'lucide-react'
import { startTransition } from 'react'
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

  const collection = createListCollection({
    items: list.items,
    itemToString: (item) => item.name,
    itemToValue: (item) => item.id,
  })

  const getStatus = () => {
    if (list.isLoading) return 'Searching...'
    if (list.items.length > 0) return null
    return list.filter ? 'No people found' : 'Type a name to search'
  }

  const status = getStatus()

  return (
    <Combobox.Root
      className={styles.Root}
      collection={collection}
      multiple
      onInputValueChange={(details) => {
        if (details.reason !== 'input-change') return
        startTransition(() => list.setFilter(details.inputValue))
      }}
    >
      <Combobox.Label className={styles.Label}>Reviewers</Combobox.Label>
      <Combobox.Control className={styles.ChipControl}>
        <Combobox.ChipGroup className={styles.ChipGroup}>
          <Combobox.Context>
            {(combobox) =>
              (combobox.selectedItems as User[]).map((user) => (
                <Combobox.Chip className={styles.Chip} key={user.id} item={user}>
                  {user.name}
                  <Combobox.ChipRemoveTrigger className={styles.ChipRemoveTrigger}>
                    <XIcon />
                  </Combobox.ChipRemoveTrigger>
                </Combobox.Chip>
              ))
            }
          </Combobox.Context>
        </Combobox.ChipGroup>
        <Combobox.Input className={styles.ChipInput} placeholder="Search people" />
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner className={styles.Positioner}>
          <Combobox.Content className={styles.Content}>
            <Combobox.Status>
              {status && (
                <div className={styles.Status}>
                  {list.isLoading && <LoaderIcon className={styles.Spinner} />}
                  <span>{status}</span>
                </div>
              )}
            </Combobox.Status>
            <Combobox.List className={styles.List}>
              {collection.items.map((user) => (
                <Combobox.Item className={styles.Item} key={user.id} item={user}>
                  <Combobox.ItemText className={styles.ItemText}>
                    <span className={styles.ItemTitle}>{user.name}</span>
                    <span className={styles.ItemSubtitle}>{user.email}</span>
                  </Combobox.ItemText>
                  <Combobox.ItemIndicator className={styles.ItemIndicator}>
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))}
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

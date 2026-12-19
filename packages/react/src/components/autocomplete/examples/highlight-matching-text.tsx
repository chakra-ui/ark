import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { Highlight } from '@ark-ui/react/highlight'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import styles from 'styles/autocomplete.module.css'

export const HighlightMatchingText = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Alice Williams', 'Bob Johnson', 'Charlie Brown', 'Diana Ross', 'Jane Doe', 'John Smith'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Assignee</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="e.g. John" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No people found</Autocomplete.Empty>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((item) => (
                <Autocomplete.Item className={styles.Item} key={item} item={item}>
                  <Autocomplete.ItemText className={styles.ItemText}>
                    <Autocomplete.Context>
                      {(autocomplete) => <Highlight text={item} query={autocomplete.value} ignoreCase />}
                    </Autocomplete.Context>
                  </Autocomplete.ItemText>
                </Autocomplete.Item>
              ))}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}

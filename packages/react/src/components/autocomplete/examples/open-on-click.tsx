import { Autocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import styles from 'styles/autocomplete.module.css'

export const OpenOnClick = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Design', 'Engineering', 'Finance', 'Marketing', 'Operations', 'Sales', 'Support'],
    filter: contains,
  })

  return (
    <Autocomplete.Root
      className={styles.Root}
      collection={collection}
      openOnClick
      onValueChange={(details) => filter(details.value)}
    >
      <Autocomplete.Label className={styles.Label}>Team</Autocomplete.Label>
      <Autocomplete.Control className={styles.Control}>
        <Autocomplete.Input className={styles.Input} placeholder="Click to see all teams" />
      </Autocomplete.Control>
      <Portal>
        <Autocomplete.Positioner className={styles.Positioner}>
          <Autocomplete.Content className={styles.Content}>
            <Autocomplete.Empty className={styles.Empty}>No teams found</Autocomplete.Empty>
            <Autocomplete.List className={styles.List}>
              {collection.items.map((item) => (
                <Autocomplete.Item className={styles.Item} key={item} item={item}>
                  <Autocomplete.ItemText className={styles.ItemText}>{item}</Autocomplete.ItemText>
                </Autocomplete.Item>
              ))}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Positioner>
      </Portal>
    </Autocomplete.Root>
  )
}

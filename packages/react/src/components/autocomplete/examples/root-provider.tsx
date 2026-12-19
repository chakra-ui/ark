import { Autocomplete, useAutocomplete, useListCollection } from '@ark-ui/react/autocomplete'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import button from 'styles/button.module.css'
import styles from 'styles/autocomplete.module.css'

export const RootProvider = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: ['Designer', 'Developer', 'Engineer', 'Manager', 'Product Owner', 'Researcher'],
    filter: contains,
  })

  const autocomplete = useAutocomplete({
    collection,
    onValueChange(details) {
      filter(details.value)
    },
  })

  return (
    <div className="stack">
      <div className="hstack">
        <button type="button" className={button.Root} onClick={() => autocomplete.focus()}>
          Focus
        </button>
        <button type="button" className={button.Root} onClick={() => autocomplete.clearValue()}>
          Clear
        </button>
      </div>
      <Autocomplete.RootProvider className={styles.Root} value={autocomplete}>
        <Autocomplete.Label className={styles.Label}>Job title</Autocomplete.Label>
        <Autocomplete.Control className={styles.Control}>
          <Autocomplete.Input className={styles.Input} placeholder="e.g. Designer" />
        </Autocomplete.Control>
        <Portal>
          <Autocomplete.Positioner className={styles.Positioner}>
            <Autocomplete.Content className={styles.Content}>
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
      </Autocomplete.RootProvider>
    </div>
  )
}

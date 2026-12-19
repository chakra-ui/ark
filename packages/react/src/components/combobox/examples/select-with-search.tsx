import { Combobox, useListCollection } from '@ark-ui/react/combobox'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { CheckIcon, ChevronsUpDownIcon, SearchIcon } from 'lucide-react'
import styles from 'styles/combobox.module.css'

const countries = [
  { label: 'Canada', value: 'ca' },
  { label: 'France', value: 'fr' },
  { label: 'Germany', value: 'de' },
  { label: 'Ghana', value: 'gh' },
  { label: 'Japan', value: 'jp' },
  { label: 'Kenya', value: 'ke' },
  { label: 'Mexico', value: 'mx' },
  { label: 'Nigeria', value: 'ng' },
  { label: 'Spain', value: 'es' },
  { label: 'United States', value: 'us' },
]

export const SelectWithSearch = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter, reset } = useListCollection({
    initialItems: countries,
    filter: contains,
  })

  return (
    <Combobox.Root
      className={styles.Root}
      collection={collection}
      popupType="dialog"
      selectionBehavior="clear"
      autoHighlight
      onInputValueChange={(details) => filter(details.inputValue)}
      onOpenChange={() => reset()}
    >
      <Combobox.Label className={styles.Label}>Country</Combobox.Label>
      <Combobox.Control>
        <Combobox.Context>
          {(combobox) => (
            <Combobox.Trigger className={styles.SelectTrigger} focusable>
              <span data-placeholder={combobox.hasSelectedItems ? undefined : ''}>
                {combobox.valueAsString || 'Select a country'}
              </span>
              <ChevronsUpDownIcon />
            </Combobox.Trigger>
          )}
        </Combobox.Context>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner className={styles.Positioner}>
          <Combobox.Content className={styles.Content}>
            <div className={styles.Search}>
              <SearchIcon />
              <Combobox.Input className={styles.SearchInput} placeholder="Search countries" />
            </div>
            <Combobox.List className={styles.List}>
              {collection.items.map((item) => (
                <Combobox.Item className={styles.Item} key={item.value} item={item}>
                  <Combobox.ItemText className={styles.ItemText}>{item.label}</Combobox.ItemText>
                  <Combobox.ItemIndicator className={styles.ItemIndicator}>
                    <CheckIcon />
                  </Combobox.ItemIndicator>
                </Combobox.Item>
              ))}
            </Combobox.List>
            <Combobox.Empty className={styles.Empty}>No countries found</Combobox.Empty>
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  )
}

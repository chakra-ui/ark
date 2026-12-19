import { Combobox, useListCollection } from '@ark-ui/solid/combobox'
import { useFilter } from '@ark-ui/solid/locale'
import { CheckIcon, ChevronsUpDownIcon, SearchIcon } from 'lucide-solid'
import { For } from 'solid-js'
import { Portal } from '@solidjs/web'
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
      class={styles.Root}
      collection={collection()}
      popupType="dialog"
      selectionBehavior="clear"
      autoHighlight
      onInputValueChange={(details) => filter(details.inputValue)}
      onOpenChange={() => reset()}
    >
      <Combobox.Label class={styles.Label}>Country</Combobox.Label>
      <Combobox.Control>
        <Combobox.Context>
          {(combobox) => (
            <Combobox.Trigger class={styles.SelectTrigger} focusable>
              <span data-placeholder={combobox().hasSelectedItems ? undefined : ''}>
                {combobox().valueAsString || 'Select a country'}
              </span>
              <ChevronsUpDownIcon />
            </Combobox.Trigger>
          )}
        </Combobox.Context>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner class={styles.Positioner}>
          <Combobox.Content class={styles.Content}>
            <div class={styles.Search}>
              <SearchIcon />
              <Combobox.Input class={styles.SearchInput} placeholder="Search countries" />
            </div>
            <Combobox.List class={styles.List}>
              <For each={collection().items}>
                {(item) => (
                  <Combobox.Item class={styles.Item} item={item}>
                    <Combobox.ItemText class={styles.ItemText}>{item.label}</Combobox.ItemText>
                    <Combobox.ItemIndicator class={styles.ItemIndicator}>
                      <CheckIcon />
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </For>
            </Combobox.List>
            <Combobox.Empty class={styles.Empty}>No countries found</Combobox.Empty>
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  )
}

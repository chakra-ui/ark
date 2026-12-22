import { Combobox, useListCollection } from '@ark-ui/solid/combobox'
import { useFilter } from '@ark-ui/solid/locale'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/combobox.module.css'

const labels = [
  { label: 'bug', value: 'bug' },
  { label: 'feature', value: 'feature' },
  { label: 'docs', value: 'docs' },
  { label: 'docs: examples', value: 'docs-examples' },
  { label: 'performance', value: 'performance' },
  { label: 'accessibility', value: 'accessibility' },
  { label: 'security', value: 'security' },
  { label: 'good first issue', value: 'good-first-issue' },
]

export const SelectAll = () => {
  const [query, setQuery] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter } = useListCollection({ initialItems: labels, filter: contains })

  return (
    <Combobox.Root
      class={styles.Root}
      collection={collection()}
      onInputValueChange={(details) => {
        setQuery(details.inputValue)
        filter(details.inputValue)
      }}
      closeOnSelect={false}
      multiple
    >
      <Combobox.Label class={styles.Label}>Labels</Combobox.Label>
      <Combobox.Context>
        {(combobox) => (
          <div class={styles.Tags}>
            {combobox().value.length === 0 && <span class={styles.TagPlaceholder}>No labels</span>}
            <For each={combobox().value} keyed={false}>
              {(value) => <span class={styles.Tag}>{labels.find((item) => item.value === value())?.label}</span>}
            </For>
          </div>
        )}
      </Combobox.Context>
      <Combobox.Control class={styles.Control}>
        <Combobox.Input class={styles.Input} placeholder="Filter labels" />
        <div class={styles.Indicators}>
          <Combobox.Trigger class={styles.Trigger}>
            <ChevronsUpDownIcon />
          </Combobox.Trigger>
        </div>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner class={styles.Positioner}>
          <Combobox.Content class={styles.Content}>
            <Combobox.Empty>
              <div class={styles.Empty}>No labels match</div>
            </Combobox.Empty>
            <Combobox.List class={styles.List}>
              <Combobox.SelectAll class={styles.SelectAll}>
                <span class={styles.SelectAllCheck}>
                  <CheckIcon class={styles.CheckMark} />
                  <MinusIcon class={styles.MixedMark} />
                </span>
                {query() ? 'All matching labels' : 'All labels'}
              </Combobox.SelectAll>
              <For each={collection().items} keyed={false}>
                {(item) => (
                  <Combobox.Item class={styles.Item} item={item()}>
                    <Combobox.ItemText class={styles.ItemText}>{item().label}</Combobox.ItemText>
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

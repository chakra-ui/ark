import { Combobox, useListCollection } from '@ark-ui/react/combobox'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { CheckIcon, ChevronsUpDownIcon, MinusIcon } from 'lucide-react'
import { useState } from 'react'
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
  const [query, setQuery] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter } = useListCollection({ initialItems: labels, filter: contains })

  return (
    <Combobox.Root
      className={styles.Root}
      collection={collection}
      onInputValueChange={(details) => {
        setQuery(details.inputValue)
        filter(details.inputValue)
      }}
      closeOnSelect={false}
      multiple
    >
      <Combobox.Label className={styles.Label}>Labels</Combobox.Label>
      <Combobox.Context>
        {(combobox) => (
          <div className={styles.Tags}>
            {combobox.value.length === 0 && <span className={styles.TagPlaceholder}>No labels</span>}
            {combobox.value.map((value) => (
              <span key={value} className={styles.Tag}>
                {labels.find((item) => item.value === value)?.label}
              </span>
            ))}
          </div>
        )}
      </Combobox.Context>
      <Combobox.Control className={styles.Control}>
        <Combobox.Input className={styles.Input} placeholder="Filter labels" />
        <div className={styles.Indicators}>
          <Combobox.Trigger className={styles.Trigger}>
            <ChevronsUpDownIcon />
          </Combobox.Trigger>
        </div>
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner className={styles.Positioner}>
          <Combobox.Content className={styles.Content}>
            <Combobox.Empty>
              <div className={styles.Empty}>No labels match</div>
            </Combobox.Empty>
            <Combobox.List className={styles.List}>
              <Combobox.SelectAll className={styles.SelectAll}>
                <span className={styles.SelectAllCheck}>
                  <CheckIcon className={styles.CheckMark} />
                  <MinusIcon className={styles.MixedMark} />
                </span>
                {query ? 'All matching labels' : 'All labels'}
              </Combobox.SelectAll>
              {collection.items.map((item) => (
                <Combobox.Item className={styles.Item} key={item.value} item={item}>
                  <Combobox.ItemText className={styles.ItemText}>{item.label}</Combobox.ItemText>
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

import { Combobox, useListCollection } from '@ark-ui/react/combobox'
import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { CheckIcon, XIcon } from 'lucide-react'
import styles from 'styles/combobox.module.css'

const CHIP_LIMIT = 3

interface Framework {
  label: string
  value: string
}

const frameworks: Framework[] = [
  { label: 'Angular', value: 'angular' },
  { label: 'Astro', value: 'astro' },
  { label: 'Ember', value: 'ember' },
  { label: 'Next.js', value: 'next' },
  { label: 'Nuxt', value: 'nuxt' },
  { label: 'Qwik', value: 'qwik' },
  { label: 'React', value: 'react' },
  { label: 'Remix', value: 'remix' },
  { label: 'Solid', value: 'solid' },
  { label: 'Svelte', value: 'svelte' },
  { label: 'Vue', value: 'vue' },
]

export const MultipleChips = () => {
  const { contains } = useFilter({ sensitivity: 'base' })

  const { collection, filter } = useListCollection({
    initialItems: frameworks,
    filter: contains,
  })

  return (
    <Combobox.Root
      className={styles.Root}
      collection={collection}
      multiple
      defaultValue={['react', 'solid', 'svelte', 'vue']}
      onInputValueChange={(details) => filter(details.inputValue)}
    >
      <Combobox.Label className={styles.Label}>Frameworks</Combobox.Label>
      <Combobox.Control className={styles.ChipControl}>
        <Combobox.ChipGroup className={styles.ChipGroup}>
          <Combobox.Context>
            {(combobox) => {
              const selected = combobox.selectedItems as Framework[]
              const visible = selected.slice(0, CHIP_LIMIT)
              const hidden = selected.length - visible.length
              return (
                <>
                  {visible.map((item) => (
                    <Combobox.Chip className={styles.Chip} key={item.value} item={item}>
                      {item.label}
                      <Combobox.ChipRemoveTrigger className={styles.ChipRemoveTrigger}>
                        <XIcon />
                      </Combobox.ChipRemoveTrigger>
                    </Combobox.Chip>
                  ))}
                  {hidden > 0 && <span className={styles.ChipOverflow}>+{hidden} more</span>}
                </>
              )
            }}
          </Combobox.Context>
        </Combobox.ChipGroup>
        <Combobox.Input
          className={styles.ChipInput}
          placeholder="Add a framework"
          aria-description="Press Backspace to select the last chip, then Backspace again to remove it"
        />
      </Combobox.Control>
      <Portal>
        <Combobox.Positioner className={styles.Positioner}>
          <Combobox.Content className={styles.Content}>
            <Combobox.Empty className={styles.Empty}>No frameworks found</Combobox.Empty>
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
          </Combobox.Content>
        </Combobox.Positioner>
      </Portal>
    </Combobox.Root>
  )
}

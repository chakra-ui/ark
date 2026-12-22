import { useFilter } from '@ark-ui/solid/locale'
import { Select, useListCollection } from '@ark-ui/solid/select'
import { ChevronsUpDownIcon, SearchIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
import { Portal } from '@solidjs/web'
import styles from 'styles/select.module.css'

const timezones = [
  { label: 'Honolulu (GMT−10)', value: 'Pacific/Honolulu' },
  { label: 'Los Angeles (GMT−8)', value: 'America/Los_Angeles' },
  { label: 'Chicago (GMT−6)', value: 'America/Chicago' },
  { label: 'New York (GMT−5)', value: 'America/New_York' },
  { label: 'São Paulo (GMT−3)', value: 'America/Sao_Paulo' },
  { label: 'London (GMT+0)', value: 'Europe/London' },
  { label: 'Lagos (GMT+1)', value: 'Africa/Lagos' },
  { label: 'Berlin (GMT+1)', value: 'Europe/Berlin' },
  { label: 'Nairobi (GMT+3)', value: 'Africa/Nairobi' },
  { label: 'Dubai (GMT+4)', value: 'Asia/Dubai' },
  { label: 'Kolkata (GMT+5:30)', value: 'Asia/Kolkata' },
  { label: 'Singapore (GMT+8)', value: 'Asia/Singapore' },
  { label: 'Tokyo (GMT+9)', value: 'Asia/Tokyo' },
  { label: 'Sydney (GMT+10)', value: 'Australia/Sydney' },
]

export const Filter = () => {
  const [query, setQuery] = createSignal('')
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter } = useListCollection({ initialItems: timezones, filter: contains })

  const search = (value: string) => {
    setQuery(value)
    filter(value)
  }

  return (
    <Select.Root
      class={styles.Root}
      collection={collection()}
      defaultValue={['Europe/London']}
      popupType="dialog"
      onOpenChange={(details) => {
        if (!details.open) search('')
      }}
    >
      <Select.Label class={styles.Label}>Timezone</Select.Label>
      <Select.Control class={styles.Control}>
        <Select.Trigger class={styles.Trigger}>
          <Select.ValueText class={styles.ValueText} placeholder="Select a timezone" />
          <Select.Indicator class={styles.Indicator}>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner class={styles.Positioner}>
          <Select.Content class={styles.Content}>
            <div class={styles.Filter}>
              <SearchIcon />
              <Select.Input
                class={styles.FilterInput}
                placeholder="Search cities"
                value={query()}
                onInput={(event) => search(event.currentTarget.value)}
              />
            </div>
            <Select.List class={styles.List}>
              <For each={collection().items} keyed={false}>
                {(item) => (
                  <Select.Item class={styles.Item} item={item()}>
                    <Select.ItemText class={styles.ItemText}>{item().label}</Select.ItemText>
                    <Select.ItemIndicator class={styles.ItemIndicator}>✓</Select.ItemIndicator>
                  </Select.Item>
                )}
              </For>
            </Select.List>
            <Select.Empty class={styles.Empty}>No cities match “{query()}”</Select.Empty>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  )
}

import { useFilter } from '@ark-ui/react/locale'
import { Portal } from '@ark-ui/react/portal'
import { Select, useListCollection } from '@ark-ui/react/select'
import { ChevronsUpDownIcon, SearchIcon } from 'lucide-react'
import { useState } from 'react'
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
  const [query, setQuery] = useState('')
  const { contains } = useFilter({ sensitivity: 'base' })
  const { collection, filter } = useListCollection({ initialItems: timezones, filter: contains })

  const search = (value: string) => {
    setQuery(value)
    filter(value)
  }

  return (
    <Select.Root
      className={styles.Root}
      collection={collection}
      defaultValue={['Europe/London']}
      popupType="dialog"
      onOpenChange={(details) => {
        if (!details.open) search('')
      }}
    >
      <Select.Label className={styles.Label}>Timezone</Select.Label>
      <Select.Control className={styles.Control}>
        <Select.Trigger className={styles.Trigger}>
          <Select.ValueText className={styles.ValueText} placeholder="Select a timezone" />
          <Select.Indicator className={styles.Indicator}>
            <ChevronsUpDownIcon />
          </Select.Indicator>
        </Select.Trigger>
      </Select.Control>
      <Portal>
        <Select.Positioner className={styles.Positioner}>
          <Select.Content className={styles.Content}>
            <div className={styles.Filter}>
              <SearchIcon />
              <Select.Input
                className={styles.FilterInput}
                placeholder="Search cities"
                value={query}
                onChange={(event) => search(event.target.value)}
              />
            </div>
            <Select.List className={styles.List}>
              {collection.items.map((item) => (
                <Select.Item className={styles.Item} key={item.value} item={item}>
                  <Select.ItemText className={styles.ItemText}>{item.label}</Select.ItemText>
                  <Select.ItemIndicator className={styles.ItemIndicator}>✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
            <Select.Empty className={styles.Empty}>No cities match “{query}”</Select.Empty>
          </Select.Content>
        </Select.Positioner>
      </Portal>
      <Select.HiddenSelect />
    </Select.Root>
  )
}

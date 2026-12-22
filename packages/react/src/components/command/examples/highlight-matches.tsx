import { Command, createListCollection } from '@ark-ui/react/command'
import { HighlightFuzzy } from '@ark-ui/react/highlight'
import { FileIcon, SearchIcon } from 'lucide-react'
import { useState } from 'react'
import styles from 'styles/command.module.css'

const files = [
  'src/components/button.tsx',
  'src/components/date-range-picker.tsx',
  'src/hooks/use-debounce.ts',
  'src/hooks/use-media-query.ts',
  'src/pages/settings/billing.tsx',
  'src/pages/settings/profile.tsx',
  'src/lib/format-currency.ts',
]

const collection = createListCollection({ items: files.map((path) => ({ value: path, label: path })) })

export const HighlightMatches = () => {
  const [opened, setOpened] = useState<string | null>(null)

  return (
    <div className="stack">
      <output>Opened: {opened ?? 'nothing yet'}</output>
      <Command.Root
        className={styles.Root}
        collection={collection}
        onSelect={(details) => setOpened(details.itemValue)}
      >
        <Command.Label className={styles.Label}>Go to file</Command.Label>
        <Command.Control className={styles.Control}>
          <SearchIcon />
          <Command.Input className={styles.Input} placeholder="Search files, like btn or setbil..." />
        </Command.Control>
        <Command.Context>
          {(command) => (
            <Command.List className={styles.List}>
              {command.collection.items.map((item) => (
                <Command.Item key={item.value} item={item} className={styles.Item}>
                  <span className={styles.ItemStart}>
                    <FileIcon />
                    <Command.ItemText className={styles.ItemText}>
                      <HighlightFuzzy text={item.label} query={command.inputValue} />
                    </Command.ItemText>
                  </span>
                </Command.Item>
              ))}
            </Command.List>
          )}
        </Command.Context>
        <Command.Empty className={styles.Empty}>No files found</Command.Empty>
      </Command.Root>
    </div>
  )
}

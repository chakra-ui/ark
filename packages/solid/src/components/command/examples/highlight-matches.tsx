import { Command, createListCollection } from '@ark-ui/solid/command'
import { HighlightFuzzy } from '@ark-ui/solid/highlight'
import { FileIcon, SearchIcon } from 'lucide-solid'
import { For, createSignal } from 'solid-js'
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
  const [opened, setOpened] = createSignal<string | null>(null)

  return (
    <div class="stack">
      <output>Opened: {opened() ?? 'nothing yet'}</output>
      <Command.Root class={styles.Root} collection={collection} onSelect={(details) => setOpened(details.itemValue)}>
        <Command.Label class={styles.Label}>Go to file</Command.Label>
        <Command.Control class={styles.Control}>
          <SearchIcon />
          <Command.Input class={styles.Input} placeholder="Search files, like btn or setbil..." />
        </Command.Control>
        <Command.Context>
          {(command) => (
            <Command.List class={styles.List}>
              <For each={command().collection.items}>
                {(item) => (
                  <Command.Item item={item} class={styles.Item}>
                    <span class={styles.ItemStart}>
                      <FileIcon />
                      <Command.ItemText class={styles.ItemText}>
                        <HighlightFuzzy text={item.label} query={command().inputValue} />
                      </Command.ItemText>
                    </span>
                  </Command.Item>
                )}
              </For>
            </Command.List>
          )}
        </Command.Context>
        <Command.Empty class={styles.Empty}>No files found</Command.Empty>
      </Command.Root>
    </div>
  )
}

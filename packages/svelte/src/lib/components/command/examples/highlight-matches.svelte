<script lang="ts">
  import { Command, createListCollection } from '@ark-ui/svelte/command'
  import { HighlightFuzzy } from '@ark-ui/svelte/highlight'
  import { FileIcon, SearchIcon } from 'lucide-svelte'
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

  let opened = $state<string | null>(null)
</script>

<div class="stack">
  <output>Opened: {opened ?? 'nothing yet'}</output>
  <Command.Root class={styles.Root} {collection} onSelect={(details) => (opened = details.itemValue)}>
    <Command.Label class={styles.Label}>Go to file</Command.Label>
    <Command.Control class={styles.Control}>
      <SearchIcon />
      <Command.Input class={styles.Input} placeholder="Search files, like btn or setbil..." />
    </Command.Control>
    <Command.Context>
      {#snippet render(command)}
        <Command.List class={styles.List}>
          {#each command().collection.items as item (item.value)}
            <Command.Item {item} class={styles.Item}>
              <span class={styles.ItemStart}>
                <FileIcon />
                <Command.ItemText class={styles.ItemText}>
                  <HighlightFuzzy text={item.label} query={command().inputValue} />
                </Command.ItemText>
              </span>
            </Command.Item>
          {/each}
        </Command.List>
      {/snippet}
    </Command.Context>
    <Command.Empty class={styles.Empty}>No files found</Command.Empty>
  </Command.Root>
</div>

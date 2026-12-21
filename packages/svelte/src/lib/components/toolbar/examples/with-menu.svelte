<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Portal } from '@ark-ui/svelte/portal'
  import { Toolbar } from '@ark-ui/svelte/toolbar'
  import { ChevronDownIcon } from 'lucide-svelte'
  import menu from 'styles/menu.module.css'
  import styles from 'styles/toolbar.module.css'

  const blocks = [
    { value: 'table', label: 'Table' },
    { value: 'image', label: 'Image' },
    { value: 'divider', label: 'Divider' },
  ]

  let inserted = $state<string[]>([])

  function insert(value: string) {
    inserted = [...inserted, blocks.find((block) => block.value === value)?.label ?? '']
  }
</script>

<div class={styles.Editor}>
  <Toolbar.Root class={styles.Root} aria-label="Document">
    <Toolbar.Context>
      {#snippet render(toolbar)}
        <Menu.Root ids={{ trigger: toolbar().getItemId('insert') }} onSelect={(details) => insert(details.value)}>
          <Toolbar.Item value="insert">
            {#snippet render(props)}
              <Menu.Trigger {...props({ class: styles.Item })}>Insert <ChevronDownIcon /></Menu.Trigger>
            {/snippet}
          </Toolbar.Item>
          <Portal>
            <Menu.Positioner class={menu.Positioner}>
              <Menu.Content class={menu.Content}>
                <Menu.List class={menu.List}>
                  {#each blocks as block (block.value)}
                    <Menu.Item value={block.value} class={menu.Item}>{block.label}</Menu.Item>
                  {/each}
                </Menu.List>
              </Menu.Content>
            </Menu.Positioner>
          </Portal>
        </Menu.Root>
      {/snippet}
    </Toolbar.Context>
  </Toolbar.Root>
  <p class={styles.Preview}>{inserted.length ? `Inserted: ${inserted.join(', ')}` : 'Nothing inserted yet'}</p>
</div>

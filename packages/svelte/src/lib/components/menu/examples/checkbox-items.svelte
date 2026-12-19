<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { CheckIcon, ChevronDownIcon } from 'lucide-svelte'
  import styles from 'styles/menu.module.css'

  const columns = [
    { value: 'name', label: 'Name', required: true },
    { value: 'status', label: 'Status' },
    { value: 'owner', label: 'Owner' },
    { value: 'updated', label: 'Last updated' },
    { value: 'size', label: 'Size' },
  ]

  let visible = $state(['name', 'status', 'owner'])

  const visibleLabels = $derived(
    columns
      .filter((c) => visible.includes(c.value))
      .map((c) => c.label)
      .join(', '),
  )

  function toggle(value: string, checked: boolean) {
    visible = checked ? [...visible, value] : visible.filter((v) => v !== value)
  }
</script>

<div class="stack">
  <output>Columns: {visibleLabels}</output>
  <Menu.Root>
    <Menu.Trigger class={styles.Trigger}>
      Columns
      <Menu.Indicator class={styles.Indicator}>
        <ChevronDownIcon />
      </Menu.Indicator>
    </Menu.Trigger>
    <Menu.Positioner class={styles.Positioner}>
      <Menu.Content class={styles.Content}>
        <Menu.List class={styles.List}>
          {#each columns as column (column.value)}
            <Menu.CheckboxItem
              class={styles.CheckboxItem}
              value={column.value}
              checked={visible.includes(column.value)}
              onCheckedChange={(checked) => toggle(column.value, checked)}
              disabled={column.required}
              closeOnSelect={false}
            >
              <Menu.ItemIndicator class={styles.ItemIndicator}>
                <CheckIcon />
              </Menu.ItemIndicator>
              <Menu.ItemText class={styles.ItemText}>{column.label}</Menu.ItemText>
            </Menu.CheckboxItem>
          {/each}
        </Menu.List>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
</div>

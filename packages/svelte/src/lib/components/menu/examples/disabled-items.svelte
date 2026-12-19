<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { ChevronDownIcon } from 'lucide-svelte'
  import field from 'styles/field.module.css'
  import styles from 'styles/menu.module.css'

  let text = $state('')
  let clipboard = $state('')

  function handleSelect(details: { value: string }) {
    if (details.value === 'cut') {
      clipboard = text
      text = ''
    }
    if (details.value === 'copy') clipboard = text
    if (details.value === 'paste') text += clipboard
    if (details.value === 'clear') text = ''
  }
</script>

<div class="stack">
  <input class={field.Input} aria-label="Note" placeholder="Type a note, then open Edit" bind:value={text} />
  <Menu.Root onSelect={handleSelect}>
    <Menu.Trigger class={styles.Trigger}>
      Edit
      <Menu.Indicator class={styles.Indicator}>
        <ChevronDownIcon />
      </Menu.Indicator>
    </Menu.Trigger>
    <Menu.Positioner class={styles.Positioner}>
      <Menu.Content class={styles.Content}>
        <Menu.List class={styles.List}>
          <Menu.Item class={styles.Item} value="cut" disabled={!text}>Cut</Menu.Item>
          <Menu.Item class={styles.Item} value="copy" disabled={!text}>Copy</Menu.Item>
          <Menu.Item class={styles.Item} value="paste" disabled={!clipboard}>Paste</Menu.Item>
          <Menu.Separator class={styles.Separator} />
          <Menu.Item class={styles.Item} value="clear" disabled={!text}>Clear</Menu.Item>
        </Menu.List>
      </Menu.Content>
    </Menu.Positioner>
  </Menu.Root>
</div>

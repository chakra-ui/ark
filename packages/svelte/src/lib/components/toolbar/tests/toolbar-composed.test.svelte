<script lang="ts">
  import { Menu } from '@ark-ui/svelte/menu'
  import { Toolbar } from '@ark-ui/svelte/toolbar'
</script>

<Toolbar.Root aria-label="Formatting">
  <Menu.Root ids={{ trigger: 'insert-trigger' }}>
    <Toolbar.Item value="insert">
      {#snippet render(props)}
        <Menu.Trigger {...props()}>Insert</Menu.Trigger>
      {/snippet}
    </Toolbar.Item>
  </Menu.Root>
</Toolbar.Root>

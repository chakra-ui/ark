<script lang="ts">
  import { Popover } from '@ark-ui/svelte/popover'
  import { ToggleGroup } from '@ark-ui/svelte/toggle-group'
  import { Toolbar, type ToolbarRootProps } from '@ark-ui/svelte/toolbar'

  const props: ToolbarRootProps = $props()
</script>

<Toolbar.Root aria-label="Formatting" {...props}>
  <ToggleGroup.Root multiple>
    <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
    <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
  </ToggleGroup.Root>
  <ToggleGroup.Root rovingFocus={false}>
    <Toolbar.Item value="align-left">
      {#snippet render(props)}
        <ToggleGroup.Item value="left" {...props()}>Left</ToggleGroup.Item>
      {/snippet}
    </Toolbar.Item>
  </ToggleGroup.Root>
  <Popover.Root>
    <Toolbar.Item value="more">
      {#snippet render(props)}
        <Popover.Trigger {...props()}>More</Popover.Trigger>
      {/snippet}
    </Toolbar.Item>
    <Popover.Positioner>
      <Popover.Content>
        <ToggleGroup.Root>
          <ToggleGroup.Item value="red">Red</ToggleGroup.Item>
          <ToggleGroup.Item value="blue">Blue</ToggleGroup.Item>
        </ToggleGroup.Root>
      </Popover.Content>
    </Popover.Positioner>
  </Popover.Root>
</Toolbar.Root>

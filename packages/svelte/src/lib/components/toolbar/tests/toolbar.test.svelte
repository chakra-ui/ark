<script lang="ts">
  import { Toolbar } from '@ark-ui/svelte/toolbar'

  const props: Toolbar.RootProps = $props()
</script>

<Toolbar.Root aria-label="Formatting" {...props}>
  <Toolbar.Group value="style" aria-label="Text style">
    <Toolbar.Item value="bold">Bold</Toolbar.Item>
    <Toolbar.Item value="italic" disabled>Italic</Toolbar.Item>
  </Toolbar.Group>
  <Toolbar.Separator />
  <Toolbar.Input value="size" aria-label="Font size" />
  <Toolbar.Link value="help" href="#help">Help</Toolbar.Link>
</Toolbar.Root>

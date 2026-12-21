<script lang="ts">
  import { Toolbar, useToolbar } from '@ark-ui/svelte/toolbar'

  const id = $props.id()
  const toolbar = useToolbar({ id })
</script>

<button type="button" onclick={() => toolbar().focus('size')}>Jump to font size</button>
<Toolbar.RootProvider value={toolbar} aria-label="Formatting">
  <Toolbar.Item value="bold">Bold</Toolbar.Item>
  <Toolbar.Input value="size" aria-label="Font size" />
</Toolbar.RootProvider>

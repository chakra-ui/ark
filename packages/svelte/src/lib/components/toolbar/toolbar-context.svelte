<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UseToolbarContext } from './use-toolbar-context.ts'

  export interface ToolbarContextProps {
    render: Snippet<[UseToolbarContext]>
  }
</script>

<script lang="ts">
  import { useToolbarContext } from './use-toolbar-context.ts'

  const { render }: ToolbarContextProps = $props()

  const context = useToolbarContext()
</script>

{@render render(context)}

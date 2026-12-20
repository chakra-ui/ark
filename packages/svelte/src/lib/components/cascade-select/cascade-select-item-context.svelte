<script module lang="ts">
  import type { Snippet } from 'svelte'

  export interface CascadeSelectItemContextProps {
    render: Snippet<[UseCascadeSelectItemContext]>
  }
</script>

<script lang="ts">
  import { useCascadeSelectItemContext, type UseCascadeSelectItemContext } from './use-cascade-select-item-context.ts'

  const props: CascadeSelectItemContextProps = $props()
  const item = useCascadeSelectItemContext()
</script>

{@render props.render(item)}

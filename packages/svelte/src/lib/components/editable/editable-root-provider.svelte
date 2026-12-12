<script module lang="ts">
  import type { Snippet } from 'svelte'
  import type { UseEditableReturn } from './use-editable.svelte.ts'

  export interface EditableRootProviderBaseProps {
    value: UseEditableReturn
  }
  export interface EditableRootProviderProps extends EditableRootProviderBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { EditableProvider } from './use-editable-context.ts'

  let { value, children }: EditableRootProviderProps = $props()

  EditableProvider(() => value())
</script>

{@render children?.()}

<script module lang="ts">
  import type { Optional } from '$lib/types'
  import type { Snippet } from 'svelte'
  import type { UseEditableProps } from './use-editable.svelte.ts'

  export interface EditableRootBaseProps extends Optional<UseEditableProps, 'id'> {}
  export interface EditableRootProps extends EditableRootBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import { splitEditableProps } from './editable-split-props.ts'
  import { EditableProvider } from './use-editable-context.ts'
  import { useEditable } from './use-editable.svelte.ts'

  let { editingValue = $bindable<string | null>(), children, ...props }: EditableRootProps = $props()

  const providedId = $props.id()

  const [useEditableProps] = $derived(splitEditableProps(props))

  const machineProps = $derived.by<UseEditableProps>(() => {
    return {
      ...useEditableProps,
      id: useEditableProps.id ?? providedId,
      editingValue,
      onEditingValueChange(details) {
        useEditableProps.onEditingValueChange?.(details)
        if (editingValue !== undefined) editingValue = details.editingValue
      },
    }
  })

  const editable = useEditable(() => machineProps)

  EditableProvider(editable)
</script>

{@render children?.()}

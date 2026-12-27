<script module lang="ts">
  import type { Snippet } from 'svelte'

  export interface FieldItemBaseProps {
    value: string
  }

  export interface FieldItemProps extends FieldItemBaseProps {
    children?: Snippet
  }
</script>

<script lang="ts">
  import type { ItemProps } from '@zag-js/field'
  import { useEnvironmentContext } from '$lib/providers/environment'
  import { FieldProvider, useFieldContext } from './use-field-context.ts'

  let { value, children }: FieldItemProps = $props()
  const parentField = useFieldContext()
  const environment = useEnvironmentContext()
  let hasLabel = $state(false)

  const itemField = $derived.by(() => {
    const parent = parentField?.()
    if (!parent) {
      throw new Error('Field.Item must be used within Field.Root')
    }

    const control = parent.getItemControlId(value)
    const label = `${control}:label`
    const item = (itemProps?: ItemProps) => ({ item: value, ...itemProps })

    return {
      ...parent,
      ids: { ...parent.ids, control, label },
      labelId: hasLabel ? label : parent.labelId,
      getLabelProps: (itemProps?: ItemProps) => ({ ...parent.getLabelProps(item(itemProps)), id: label }),
      getControlProps: (itemProps?: ItemProps) => parent.getControlProps(item(itemProps)),
      getInputProps: (itemProps?: ItemProps) => parent.getInputProps(item(itemProps)),
      getTextareaProps: (itemProps?: ItemProps) => parent.getTextareaProps(item(itemProps)),
      getSelectProps: (itemProps?: ItemProps) => parent.getSelectProps(item(itemProps)),
    }
  })

  FieldProvider(() => itemField)

  $effect(() => {
    hasLabel = !!(environment().getRootNode() as Document).getElementById(itemField.ids.label)
  })
</script>

{#if children}
  {@render children()}
{/if}

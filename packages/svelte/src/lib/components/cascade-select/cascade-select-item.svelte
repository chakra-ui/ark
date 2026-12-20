<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { ItemProps, ItemState } from '@zag-js/cascade-select'

  export interface CascadeSelectItemState extends ItemState {}

  export interface CascadeSelectItemBaseProps
    extends ItemProps, PolymorphicProps<'div', CascadeSelectItemState>, RefAttribute {}
  export interface CascadeSelectItemProps extends Assign<HTMLProps<'div'>, CascadeSelectItemBaseProps> {}
</script>

<script lang="ts">
  import { Ark } from '$lib/components/factory'
  import { createSplitProps } from '$lib/utils/create-split-props'
  import { mergeProps } from '@zag-js/svelte'
  import { useCascadeSelectContext } from './use-cascade-select-context.ts'
  import { CascadeSelectItemProvider } from './use-cascade-select-item-context.ts'
  import { CascadeSelectItemPropsProvider } from './use-cascade-select-item-props-context.ts'

  let { ref = $bindable(null), ...props }: CascadeSelectItemProps = $props()
  const cascadeSelect = useCascadeSelectContext()
  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['item', 'indexPath', 'value']))
  const mergedProps = $derived(mergeProps(cascadeSelect().getItemProps(itemProps), localProps))

  const itemState = $derived(cascadeSelect().getItemState(itemProps))

  CascadeSelectItemProvider(() => itemState)
  CascadeSelectItemPropsProvider(() => itemProps)
</script>

<Ark as="div" bind:ref {...mergedProps} state={itemState} />

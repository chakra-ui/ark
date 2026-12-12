<script module lang="ts">
  import type { Assign, HTMLProps, PolymorphicProps, RefAttribute } from '$lib/types'
  import type { ItemProps, ItemState } from '@zag-js/segmented-control'

  export interface SegmentGroupItemState extends ItemState {}
  export interface SegmentGroupItemBaseProps
    extends ItemProps, PolymorphicProps<'button', SegmentGroupItemState>, RefAttribute {}
  export interface SegmentGroupItemProps extends Assign<HTMLProps<'button'>, SegmentGroupItemBaseProps> {}
</script>

<script lang="ts">
  import { mergeProps } from '@zag-js/svelte'
  import { Ark } from '../factory/index.ts'
  import { useSegmentGroupContext } from './use-segment-group-context.ts'
  import { SegmentGroupItemProvider } from './use-segment-group-item-context.ts'
  import { SegmentGroupItemPropsProvider } from './use-segment-group-item-props-context.ts'
  import { createSplitProps } from '$lib/utils/create-split-props'

  let { ref = $bindable(null), ...props }: SegmentGroupItemProps = $props()

  const [itemProps, localProps] = $derived(createSplitProps<ItemProps>()(props, ['value', 'disabled', 'invalid']))

  const segmentGroup = useSegmentGroupContext()

  const itemState = $derived(segmentGroup().getItemState(itemProps))
  const mergedProps = $derived(mergeProps(segmentGroup().getItemProps(itemProps), localProps))

  SegmentGroupItemProvider(() => itemState)
  SegmentGroupItemPropsProvider(() => itemProps)
</script>

<Ark as="button" bind:ref {...mergedProps} state={itemState} />

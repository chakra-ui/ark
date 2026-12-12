import type { ItemProps, ItemState } from '@zag-js/segmented-control'
import { mergeProps } from '@zag-js/solid'
import { createMemo } from 'solid-js'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useSegmentGroupContext } from './use-segment-group-context.ts'
import { SegmentGroupItemProvider } from './use-segment-group-item-context.ts'
import { SegmentGroupItemPropsProvider } from './use-segment-group-item-props-context.ts'

export interface SegmentGroupItemState extends ItemState {}

export interface SegmentGroupItemBaseProps extends ItemProps, PolymorphicProps<'button', SegmentGroupItemState> {}
export interface SegmentGroupItemProps extends Assign<HTMLProps<'button'>, SegmentGroupItemBaseProps> {}

export const SegmentGroupItem = (props: SegmentGroupItemProps) => {
  const [itemProps, localProps] = createSplitProps<ItemProps>()(props, ['value', 'disabled', 'invalid'])

  const segmentGroup = useSegmentGroupContext()
  const mergedProps = mergeProps(() => segmentGroup().getItemProps(itemProps), localProps)

  const itemState = createMemo(() => segmentGroup().getItemState(itemProps))

  return (
    <SegmentGroupItemPropsProvider value={itemProps}>
      <SegmentGroupItemProvider value={itemState}>
        <ark.button {...mergedProps} state={segmentGroup().getItemState(itemProps)} />
      </SegmentGroupItemProvider>
    </SegmentGroupItemPropsProvider>
  )
}

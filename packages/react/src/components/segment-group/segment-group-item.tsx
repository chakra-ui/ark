'use client'

import type { ItemProps, ItemState } from '@zag-js/segmented-control'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useSegmentGroupContext } from './use-segment-group-context.ts'
import { SegmentGroupItemProvider } from './use-segment-group-item-context.ts'
import { SegmentGroupItemPropsProvider } from './use-segment-group-item-props-context.ts'

export interface SegmentGroupItemState extends ItemState {}

export interface SegmentGroupItemBaseProps extends ItemProps, PolymorphicProps<SegmentGroupItemState> {}
export interface SegmentGroupItemProps extends Assign<HTMLProps<'button'>, SegmentGroupItemBaseProps> {}

const splitItemProps = createSplitProps<ItemProps>()

export const SegmentGroupItem = forwardRef<HTMLButtonElement, SegmentGroupItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['value', 'disabled', 'invalid'])
  const segmentGroup = useSegmentGroupContext()
  const mergedProps = mergeProps(segmentGroup.getItemProps(itemProps), localProps)
  const itemState = segmentGroup.getItemState(itemProps)

  return (
    <SegmentGroupItemPropsProvider value={itemProps}>
      <SegmentGroupItemProvider value={itemState}>
        <ark.button {...mergedProps} ref={ref} state={itemState} />
      </SegmentGroupItemProvider>
    </SegmentGroupItemPropsProvider>
  )
})

SegmentGroupItem.displayName = 'SegmentGroupItem'

'use client'

import { mergeProps } from '@zag-js/react'
import type { VirtualItem } from '@zag-js/virtualizer'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useListVirtualizerContext } from './use-list-virtualizer-context.ts'

interface ItemProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}

export interface ListVirtualizerItemBaseProps extends ItemProps, PolymorphicProps {}

export interface ListVirtualizerItemProps extends HTMLProps<'div'>, ListVirtualizerItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const ListVirtualizerItem = forwardRef<HTMLDivElement, ListVirtualizerItemProps>((props, ref) => {
  const [{ item }, localProps] = splitItemProps(props, ['item'])
  const virtualizer = useListVirtualizerContext()
  const mergedProps = mergeProps(virtualizer.getItemProps(item), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

ListVirtualizerItem.displayName = 'ListVirtualizerItem'

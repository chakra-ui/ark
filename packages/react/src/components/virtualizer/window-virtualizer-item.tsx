'use client'

import { mergeProps } from '@zag-js/react'
import type { VirtualItem } from '@zag-js/virtualizer'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useWindowVirtualizerContext } from './use-window-virtualizer-context.ts'

interface ItemProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}

export interface WindowVirtualizerItemBaseProps extends ItemProps, PolymorphicProps {}

export interface WindowVirtualizerItemProps extends HTMLProps<'div'>, WindowVirtualizerItemBaseProps {}

const splitItemProps = createSplitProps<ItemProps>()

export const WindowVirtualizerItem = forwardRef<HTMLDivElement, WindowVirtualizerItemProps>((props, ref) => {
  const [{ item }, localProps] = splitItemProps(props, ['item'])
  const virtualizer = useWindowVirtualizerContext()
  const mergedProps = mergeProps(virtualizer.getItemProps(item), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

WindowVirtualizerItem.displayName = 'WindowVirtualizerItem'

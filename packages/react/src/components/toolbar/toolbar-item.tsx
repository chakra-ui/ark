'use client'

import { mergeProps } from '@zag-js/react'
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarItemState extends ItemState {}

export interface ToolbarItemBaseProps extends ItemProps, PolymorphicProps<ToolbarItemState> {}
export interface ToolbarItemProps extends Assign<HTMLProps<'button'>, ToolbarItemBaseProps> {}

const splitItemProps = createSplitProps<ItemProps>()

export const ToolbarItem = forwardRef<HTMLButtonElement, ToolbarItemProps>((props, ref) => {
  const [itemProps, localProps] = splitItemProps(props, ['value', 'disabled', 'focusableWhenDisabled'])
  const toolbar = useToolbarContext()
  const mergedProps = mergeProps(toolbar.getItemProps(itemProps), localProps)

  return <ark.button {...mergedProps} ref={ref} state={toolbar.getItemState(itemProps)} />
})

ToolbarItem.displayName = 'ToolbarItem'

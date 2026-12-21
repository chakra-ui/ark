'use client'

import { mergeProps } from '@zag-js/react'
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarInputState extends ItemState {}

export interface ToolbarInputBaseProps extends ItemProps, PolymorphicProps<ToolbarInputState> {}
export interface ToolbarInputProps extends Assign<HTMLProps<'input'>, ToolbarInputBaseProps> {}

const splitInputProps = createSplitProps<ItemProps>()

export const ToolbarInput = forwardRef<HTMLInputElement, ToolbarInputProps>((props, ref) => {
  const [itemProps, localProps] = splitInputProps(props, ['value', 'disabled', 'focusableWhenDisabled'])
  const toolbar = useToolbarContext()
  const mergedProps = mergeProps(toolbar.getInputProps(itemProps), localProps)

  return <ark.input {...mergedProps} ref={ref} state={toolbar.getItemState(itemProps)} />
})

ToolbarInput.displayName = 'ToolbarInput'

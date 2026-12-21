'use client'

import { mergeProps } from '@zag-js/react'
import type { GroupProps } from '@zag-js/toolbar'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarGroupBaseProps extends GroupProps, PolymorphicProps {}
export interface ToolbarGroupProps extends Assign<HTMLProps<'div'>, ToolbarGroupBaseProps> {}

const splitGroupProps = createSplitProps<GroupProps>()

export const ToolbarGroup = forwardRef<HTMLDivElement, ToolbarGroupProps>((props, ref) => {
  const [groupProps, localProps] = splitGroupProps(props, ['value', 'disabled'])
  const toolbar = useToolbarContext()
  const mergedProps = mergeProps(toolbar.getGroupProps(groupProps), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

ToolbarGroup.displayName = 'ToolbarGroup'

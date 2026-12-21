'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { type UseToolbarProps, useToolbar } from './use-toolbar.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'

export interface ToolbarRootBaseProps extends UseToolbarProps, PolymorphicProps {}
export interface ToolbarRootProps extends Assign<HTMLProps<'div'>, ToolbarRootBaseProps> {}

const splitRootProps = createSplitProps<UseToolbarProps>()

export const ToolbarRoot = forwardRef<HTMLDivElement, ToolbarRootProps>((props, ref) => {
  const [useToolbarProps, localProps] = splitRootProps(props, ['disabled', 'id', 'ids', 'loopFocus', 'orientation'])
  const toolbar = useToolbar(useToolbarProps)
  const mergedProps = mergeProps(toolbar.getRootProps(), localProps)

  return (
    <ToolbarProvider value={toolbar}>
      <ark.div {...mergedProps} ref={ref} />
    </ToolbarProvider>
  )
})

ToolbarRoot.displayName = 'ToolbarRoot'

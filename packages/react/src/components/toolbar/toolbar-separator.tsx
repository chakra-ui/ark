'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarSeparatorBaseProps extends PolymorphicProps {}
export interface ToolbarSeparatorProps extends HTMLProps<'div'>, ToolbarSeparatorBaseProps {}

export const ToolbarSeparator = forwardRef<HTMLDivElement, ToolbarSeparatorProps>((props, ref) => {
  const toolbar = useToolbarContext()
  const mergedProps = mergeProps(toolbar.getSeparatorProps(), props)

  return <ark.div {...mergedProps} ref={ref} />
})

ToolbarSeparator.displayName = 'ToolbarSeparator'

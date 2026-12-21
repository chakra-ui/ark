'use client'

import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import type { UseToolbarReturn } from './use-toolbar.ts'
import { ToolbarProvider } from './use-toolbar-context.ts'

interface RootProviderProps {
  value: UseToolbarReturn
}

export interface ToolbarRootProviderBaseProps extends RootProviderProps, PolymorphicProps {}
export interface ToolbarRootProviderProps extends HTMLProps<'div'>, ToolbarRootProviderBaseProps {}

const splitRootProviderProps = createSplitProps<RootProviderProps>()

export const ToolbarRootProvider = forwardRef<HTMLDivElement, ToolbarRootProviderProps>((props, ref) => {
  const [{ value: toolbar }, localProps] = splitRootProviderProps(props, ['value'])
  const mergedProps = mergeProps(toolbar.getRootProps(), localProps)

  return (
    <ToolbarProvider value={toolbar}>
      <ark.div {...mergedProps} ref={ref} />
    </ToolbarProvider>
  )
})

ToolbarRootProvider.displayName = 'ToolbarRootProvider'

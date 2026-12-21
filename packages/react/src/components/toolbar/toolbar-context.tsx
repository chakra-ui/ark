'use client'

import type { ReactNode } from 'react'
import { type UseToolbarContext, useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarContextProps {
  children: (context: UseToolbarContext) => ReactNode
}

export const ToolbarContext = (props: ToolbarContextProps) => props.children(useToolbarContext())

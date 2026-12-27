'use client'

import { createContext } from '../../utils/create-context.ts'
import type { UseToolbarReturn } from './use-toolbar.ts'

export interface UseToolbarContext extends UseToolbarReturn {}

export const [ToolbarProvider, useToolbarContext, ToolbarStateContext] = createContext<UseToolbarContext>({
  name: 'ToolbarContext',
  hookName: 'useToolbarContext',
  providerName: '<ToolbarProvider />',
})

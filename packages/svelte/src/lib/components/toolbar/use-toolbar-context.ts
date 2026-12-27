import { createContext } from '$lib/utils/create-context'
import type { UseToolbarReturn } from './use-toolbar.svelte.ts'

export interface UseToolbarContext extends UseToolbarReturn {}

export const [ToolbarProvider, useToolbarContext, ToolbarContextKey] = createContext<UseToolbarContext>({
  name: 'ToolbarContext',
  hookName: 'useToolbarContext',
  providerName: '<ToolbarProvider />',
})

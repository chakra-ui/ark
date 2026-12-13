import { createContext } from './create-context.ts'

export const [PopupParentProvider, usePopupParentContext] = createContext<string>({
  hookName: 'usePopupParentContext',
  providerName: '<PopupParentProvider />',
  strict: false,
})

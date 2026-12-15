import { createContext } from './create-context.ts'

export const [PopupParentProvider, usePopupParentContext] = createContext<string | undefined>('PopupParentContext')

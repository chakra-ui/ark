'use client'

import { createContext } from './create-context.ts'

export const [PopupParentProvider, usePopupParentContext] = createContext<string | undefined>({
  name: 'PopupParentContext',
  strict: false,
})

'use client'

import { createContext } from '../../utils/create-context.ts'

export const [MenuContentValueProvider, useMenuContentValueContext] = createContext<string | undefined>({
  name: 'MenuContentValueContext',
  hookName: 'useMenuContentValueContext',
  providerName: '<MenuContentValueProvider />',
  strict: false,
})

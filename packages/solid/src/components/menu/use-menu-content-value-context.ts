import type { Accessor } from 'solid-js'
import { createContext } from '../../utils/create-context.ts'

export const [MenuContentValueProvider, useMenuContentValueContext] = createContext<Accessor<string | undefined>>({
  hookName: 'useMenuContentValueContext',
  providerName: '<MenuContentValueProvider />',
  strict: false,
})

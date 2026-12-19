import type { Accessor } from '$lib/types'
import { createContext } from '$lib/utils/create-context'

export const [MenuContentValueProvider, useMenuContentValueContext] = createContext<Accessor<string | undefined>>({
  name: 'MenuContentValueContext',
  hookName: 'useMenuContentValueContext',
  providerName: '<MenuContentValueProvider />',
  strict: false,
})

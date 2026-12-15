import { createContext } from '$lib/utils/create-context'

export const [PopupParentProvider, usePopupParentContext] = createContext<(() => string | undefined) | undefined>({
  name: 'PopupParentContext',
  strict: false,
})

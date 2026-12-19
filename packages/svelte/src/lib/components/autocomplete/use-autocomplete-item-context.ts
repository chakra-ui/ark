import type { Accessor } from '$lib/types'
import { createContext } from '$lib/utils/create-context'
import type { ItemState } from '@zag-js/autocomplete'

export interface UseAutocompleteItemContext extends Accessor<ItemState> {}

export const [AutocompleteItemProvider, useAutocompleteItemContext] = createContext<UseAutocompleteItemContext>({
  name: 'AutocompleteItemContext',
  hookName: 'useAutocompleteItemContext',
  providerName: '<AutocompleteItemProvider />',
})

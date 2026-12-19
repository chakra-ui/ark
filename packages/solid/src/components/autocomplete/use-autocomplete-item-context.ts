import type { ItemState } from '@zag-js/autocomplete'
import type { Accessor } from 'solid-js'
import { createContext } from '../../utils/create-context.ts'

export interface UseAutocompleteItemContext extends Accessor<ItemState> {}

export const [AutocompleteItemProvider, useAutocompleteItemContext] = createContext<UseAutocompleteItemContext>({
  hookName: 'useAutocompleteItemContext',
  providerName: '<AutocompleteItemProvider />',
})

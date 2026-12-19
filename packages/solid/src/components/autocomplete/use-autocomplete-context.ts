import { createContext } from '../../utils/create-context.ts'
import type { CollectionItem } from '../collection/index.tsx'
import type { UseAutocompleteReturn } from './use-autocomplete.ts'

export interface UseAutocompleteContext<T extends CollectionItem> extends UseAutocompleteReturn<T> {}

export const [AutocompleteProvider, useAutocompleteContext] = createContext<UseAutocompleteContext<any>>({
  hookName: 'useAutocompleteContext',
  providerName: '<AutocompleteProvider />',
})

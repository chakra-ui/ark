import { createContext } from '$lib/utils/create-context'
import type { CollectionItem } from '../collection/index.ts'
import type { UseAutocompleteReturn } from './use-autocomplete.svelte.ts'

export interface UseAutocompleteContext<T extends CollectionItem> extends UseAutocompleteReturn<T> {}

export const [AutocompleteProvider, useAutocompleteContext] = createContext<UseAutocompleteContext<CollectionItem>>({
  name: 'AutocompleteContext',
  hookName: 'useAutocompleteContext',
  providerName: '<AutocompleteProvider />',
})

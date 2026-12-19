'use client'

import type { ItemState } from '@zag-js/autocomplete'
import { createContext } from '../../utils/create-context.ts'

export interface UseAutocompleteItemContext extends ItemState {}

export const [AutocompleteItemProvider, useAutocompleteItemContext] = createContext<UseAutocompleteItemContext>({
  name: 'AutocompleteItemContext',
  hookName: 'useAutocompleteItemContext',
  providerName: '<AutocompleteItemProvider />',
})

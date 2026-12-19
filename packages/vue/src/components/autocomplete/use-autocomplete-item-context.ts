import type { ItemState } from '@zag-js/autocomplete'
import type { ComputedRef } from 'vue'
import { createContext } from '../../utils/create-context.ts'

export interface UseAutocompleteItemContext extends ComputedRef<ItemState> {}

export const [AutocompleteItemProvider, useAutocompleteItemContext] =
  createContext<UseAutocompleteItemContext>('AutocompleteItemContext')

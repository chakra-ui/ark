'use client'

import type { ItemGroupProps } from '@zag-js/autocomplete'
import { createContext } from '../../utils/create-context.ts'

export interface UseAutocompleteItemGroupPropsContext extends ItemGroupProps {}

export const [AutocompleteItemGroupPropsProvider, useAutocompleteItemGroupPropsContext] = createContext<ItemGroupProps>(
  {
    name: 'AutocompleteItemGroupPropsContext',
    hookName: 'useAutocompleteItemGroupPropsContext',
    providerName: '<AutocompleteItemGroupPropsProvider />',
  },
)

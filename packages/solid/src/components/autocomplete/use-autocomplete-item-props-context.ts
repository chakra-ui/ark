import type { ItemProps } from '@zag-js/autocomplete'
import { createContext } from '../../utils/create-context.ts'

export interface UseAutocompleteItemPropsContext extends ItemProps {}

export const [AutocompleteItemPropsProvider, useAutocompleteItemPropsContext] =
  createContext<UseAutocompleteItemPropsContext>({
    hookName: 'useAutocompleteItemPropsContext',
    providerName: '<AutocompleteItemPropsProvider />',
  })

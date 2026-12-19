import type { Accessor } from '$lib/types'
import { createContext } from '$lib/utils/create-context'
import type { ItemProps } from '@zag-js/autocomplete'

export interface UseAutocompleteItemPropsContext extends Accessor<ItemProps> {}

export const [AutocompleteItemPropsProvider, useAutocompleteItemPropsContext] =
  createContext<UseAutocompleteItemPropsContext>({
    name: 'AutocompleteItemPropsContext',
    hookName: 'useAutocompleteItemPropsContext',
    providerName: '<AutocompleteItemPropsProvider />',
  })

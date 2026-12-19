import type { Accessor } from '$lib/types'
import { createContext } from '$lib/utils/create-context'
import type { ItemGroupProps } from '@zag-js/autocomplete'

export interface UseAutocompleteItemGroupPropsContext extends Accessor<ItemGroupProps> {}

export const [AutocompleteItemGroupPropsProvider, useAutocompleteItemGroupPropsContext] =
  createContext<UseAutocompleteItemGroupPropsContext>({
    name: 'AutocompleteItemGroupPropsContext',
  })

import { createContext } from '../../utils/create-context.ts'
import type { CollectionItem } from '../collection/index.ts'
import type { UsePresenceProps } from '../presence/index.ts'
import type { UseAutocompleteReturn } from './use-autocomplete.ts'

export interface UseAutocompleteContext<T extends CollectionItem = CollectionItem>
  extends UseAutocompleteReturn<T>, UsePresenceProps {}

export const [AutocompleteProvider, useAutocompleteContext] =
  createContext<UseAutocompleteContext<any>>('AutocompleteContext')

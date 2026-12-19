import type { JSX } from '@solidjs/web'
import type { CollectionItem } from '../collection/index.tsx'
import { type UseAutocompleteContext, useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteContextProps<T extends CollectionItem> {
  children: (context: UseAutocompleteContext<T>) => JSX.Element
}

export const AutocompleteContext = <T extends CollectionItem>(props: AutocompleteContextProps<T>) =>
  props.children(useAutocompleteContext())

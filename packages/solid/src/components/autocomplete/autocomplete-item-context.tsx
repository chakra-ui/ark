import type { JSX } from '@solidjs/web'
import { type UseAutocompleteItemContext, useAutocompleteItemContext } from './use-autocomplete-item-context.ts'

export interface AutocompleteItemContextProps {
  children: (context: UseAutocompleteItemContext) => JSX.Element
}

export const AutocompleteItemContext = (props: AutocompleteItemContextProps) =>
  props.children(useAutocompleteItemContext())

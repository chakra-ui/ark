'use client'

import type { ReactNode } from 'react'
import { type UseAutocompleteItemContext, useAutocompleteItemContext } from './use-autocomplete-item-context.ts'

export interface AutocompleteItemContextProps {
  children: (context: UseAutocompleteItemContext) => ReactNode
}

export const AutocompleteItemContext = (props: AutocompleteItemContextProps) =>
  props.children(useAutocompleteItemContext())

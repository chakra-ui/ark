'use client'

import type { ReactNode } from 'react'
import type { CollectionItem } from '../collection/index.ts'
import { type UseAutocompleteContext, useAutocompleteContext } from './use-autocomplete-context.ts'

export interface AutocompleteContextProps<T extends CollectionItem> {
  children: (context: UseAutocompleteContext<T>) => ReactNode
}

export const AutocompleteContext = <T extends CollectionItem>(props: AutocompleteContextProps<T>) =>
  props.children(useAutocompleteContext())

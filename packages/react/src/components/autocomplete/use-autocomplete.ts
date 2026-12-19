'use client'

import * as autocomplete from '@zag-js/autocomplete'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import type { CollectionItem, ListCollection } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseAutocompleteProps<T extends CollectionItem> extends Optional<
  Omit<autocomplete.Props<T>, 'dir' | 'field' | 'getRootNode' | 'collection' | 'locale'>,
  'id'
> {
  /**
   * The collection of items
   */
  collection: ListCollection<T>
}

export interface UseAutocompleteReturn<T extends CollectionItem> extends autocomplete.Api<PropTypes, T> {}

export const useAutocomplete = <T extends CollectionItem>(props: UseAutocompleteProps<T>): UseAutocompleteReturn<T> => {
  const id = useId()
  const { dir, locale } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps: autocomplete.Props<T> = {
    id,
    ids: {
      label: field?.ids.label,
      input: field?.ids.control,
    },
    field: field ?? undefined,
    dir,
    locale,
    getRootNode,

    ...props,
  }

  const service = useMachine(autocomplete.machine, machineProps)
  return autocomplete.connect(service, normalizeProps)
}

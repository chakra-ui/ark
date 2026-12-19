import * as autocomplete from '@zag-js/autocomplete'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import type { CollectionItem, ListCollection } from '../collection/index.tsx'
import { useFieldContext } from '../field/index.tsx'

export interface UseAutocompleteProps<T extends CollectionItem> extends Optional<
  Omit<autocomplete.Props<T>, 'collection' | 'dir' | 'field' | 'getRootNode' | 'locale'>,
  'id'
> {
  /**
   * The collection of items
   */
  collection: ListCollection<T>
}

export interface UseAutocompleteReturn<T extends CollectionItem> extends Accessor<autocomplete.Api<PropTypes, T>> {}

export const useAutocomplete = <T extends CollectionItem>(
  props: MaybeAccessor<UseAutocompleteProps<T>>,
): UseAutocompleteReturn<T> => {
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const id = createUniqueId()
  const field = useFieldContext()

  const machineProps = createMemo(() => ({
    id,
    ids: {
      label: field?.().ids.label,
      input: field?.().ids.control,
    },
    field: field?.(),
    dir: locale().dir,
    locale: locale().locale,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
  }))

  const service = useMachine(autocomplete.machine, machineProps)
  return createMemo(() => autocomplete.connect<PropTypes, T>(service, normalizeProps))
}

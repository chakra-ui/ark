import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import * as autocomplete from '@zag-js/autocomplete'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import type { CollectionItem, ListCollection } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseAutocompleteProps<T extends CollectionItem> extends Omit<
  autocomplete.Props<T>,
  'dir' | 'field' | 'getRootNode' | 'collection' | 'locale'
> {
  /**
   * The collection of items
   */
  collection: MaybeFunction<ListCollection<T>>
}

export interface UseAutocompleteReturn<T extends CollectionItem> extends Accessor<autocomplete.Api<PropTypes, T>> {}

export const useAutocomplete = <T extends CollectionItem>(
  props: MaybeFunction<UseAutocompleteProps<T>>,
): UseAutocompleteReturn<T> => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    const collection = runIfFn(resolvedProps.collection)
    return {
      ids: {
        label: field?.()?.ids.label,
        input: field?.()?.ids.control,
      },
      field: field?.(),
      dir: locale().dir,
      locale: locale().locale,
      getRootNode: env().getRootNode,
      ...resolvedProps,
      collection,
    }
  })

  const service = useMachine(autocomplete.machine, () => machineProps)
  const api = $derived(autocomplete.connect(service, normalizeProps))

  return () => api
}

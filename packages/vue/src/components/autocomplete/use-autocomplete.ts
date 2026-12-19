import * as autocomplete from '@zag-js/autocomplete'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { CollectionItem } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './autocomplete.ts'

export interface UseAutocompleteProps<T extends CollectionItem> extends Optional<
  Omit<autocomplete.Props<T>, 'dir' | 'field' | 'getRootNode' | 'locale'>,
  'id'
> {
  /**
   * The v-model text of the input
   */
  modelValue?: autocomplete.Props<T>['value']
}

export interface UseAutocompleteReturn<T extends CollectionItem> extends ComputedRef<autocomplete.Api<PropTypes, T>> {}

export const useAutocomplete = <T extends CollectionItem>(
  props: MaybeRefOrGetter<UseAutocompleteProps<T>>,
  emit?: EmitFn<RootEmits<T>>,
): UseAutocompleteReturn<T> => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<autocomplete.Props<T>>(() => {
    const localeProps = toValue<UseAutocompleteProps<T>>(props)

    return {
      id,
      ids: {
        label: field?.value.ids.label,
        input: field?.value.ids.control,
      },
      field: field?.value,
      dir: locale.value.dir,
      locale: locale.value.locale,
      value: localeProps.modelValue,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
      onHighlightChange: (details) => {
        emit?.('highlightChange', details)
        emit?.('update:highlightedValue', details.highlightedValue)
        localeProps.onHighlightChange?.(details)
      },
      onSelect: (details) => {
        emit?.('select', details)
        localeProps.onSelect?.(details)
      },
      onOpenChange: (details) => {
        emit?.('openChange', details)
        emit?.('update:open', details.open)
        localeProps.onOpenChange?.(details)
      },
      onValueChange: (details) => {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localeProps.onValueChange?.(details)
      },
    }
  })

  const service = useMachine(autocomplete.machine, context)
  return computed(() => autocomplete.connect(service, normalizeProps))
}

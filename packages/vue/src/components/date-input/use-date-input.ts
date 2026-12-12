import * as dateInput from '@zag-js/date-input'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './date-input.types.ts'

export interface UseDateInputProps extends Optional<Omit<dateInput.Props, 'dir' | 'field' | 'getRootNode'>, 'id'> {
  /**
   * The v-model value of the date input
   */
  modelValue?: dateInput.Props['value']
}

export interface UseDateInputReturn extends ComputedRef<dateInput.Api<PropTypes>> {}

export const useDateInput = (
  props: MaybeRefOrGetter<UseDateInputProps> = {},
  emit?: EmitFn<RootEmits>,
): UseDateInputReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<dateInput.Props>(() => {
    const localeProps = toValue<UseDateInputProps>(props)

    return {
      id,
      dir: locale.value.dir,
      locale: locale.value.locale,
      value: localeProps.modelValue,
      getRootNode: env?.value.getRootNode,
      field: field?.value,
      ...cleanProps(localeProps),
      onFocusChange: (details) => {
        emit?.('focusChange', details)
        localeProps.onFocusChange?.(details)
      },
      onPlaceholderChange: (details) => {
        emit?.('placeholderChange', details)
        emit?.('update:placeholderValue', details.placeholderValue)
        localeProps.onPlaceholderChange?.(details)
      },
      onValueChange: (details) => {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localeProps.onValueChange?.(details)
      },
    }
  })

  const service = useMachine(dateInput.machine, context)
  return computed(() => dateInput.connect(service, normalizeProps))
}

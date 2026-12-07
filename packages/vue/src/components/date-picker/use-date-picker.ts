import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { toBooleanValue } from '../../utils/boolean.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import { useFieldsetContext } from '../fieldset/index.ts'
import type { RootEmits } from './date-picker.types.ts'

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {
  /**
   * The v-model value of the date picker
   */
  modelValue?: datePicker.Props['value']
}

export interface UseDatePickerReturn extends ComputedRef<datePicker.Api<PropTypes>> {}

export const useDatePicker = (
  props: MaybeRefOrGetter<UseDatePickerProps> = {},
  emit?: EmitFn<RootEmits>,
): UseDatePickerReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()
  const fieldset = useFieldsetContext()

  const context = computed<datePicker.Props>(() => {
    const localeProps = toValue<UseDatePickerProps>(props)
    const fieldContext = field?.value
    const fieldsetContext = fieldset?.value
    const cleanedProps = cleanProps(localeProps)
    const machineId = cleanedProps.id ?? id
    const fieldsetDisabled =
      fieldsetContext?.disabled !== undefined ? toBooleanValue(fieldsetContext.disabled) : undefined

    return {
      id,
      dir: locale.value.dir,
      locale: locale.value.locale,
      value: localeProps.modelValue,
      disabled: fieldContext?.disabled ?? fieldsetDisabled,
      readOnly: fieldContext?.readOnly,
      required: fieldContext?.required,
      invalid: fieldContext?.invalid ?? fieldsetContext?.invalid,
      getRootNode: env?.value.getRootNode,
      ...cleanedProps,
      ids: fieldContext
        ? {
            label: (index) => (index === 0 ? fieldContext.ids.label : `datepicker:${machineId}:label:${index}`),
            input: (index) => (index === 0 ? fieldContext.ids.control : `datepicker:${machineId}:input:${index}`),
            ...cleanedProps.ids,
          }
        : cleanedProps.ids,
      onFocusChange: (details) => {
        emit?.('focusChange', details)
        emit?.('update:focusedValue', details.focusedValue)
        localeProps.onFocusChange?.(details)
      },
      onViewChange: (details) => {
        emit?.('viewChange', details)
        emit?.('update:view', details.view)
        localeProps.onViewChange?.(details)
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
      onVisibleRangeChange: (details) => {
        emit?.('visibleRangeChange', details)
        localeProps.onVisibleRangeChange?.(details)
      },
    }
  })

  const service = useMachine(datePicker.machine, context)
  return computed(() => datePicker.connect(service, normalizeProps))
}

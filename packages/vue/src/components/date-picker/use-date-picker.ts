import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './date-picker.types.ts'

export interface UseDatePickerProps extends Optional<
  Omit<datePicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {
  /**
   * The v-model value of the date picker
   */
  modelValue?: datePicker.Props['value']
}

export interface UseDatePickerReturn extends ComputedRef<datePicker.Api<PropTypes> & { id: string | undefined }> {}

export const useDatePicker = (
  props: MaybeRefOrGetter<UseDatePickerProps> = {},
  emit?: EmitFn<RootEmits>,
): UseDatePickerReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<datePicker.Props>(() => {
    const localeProps = toValue<UseDatePickerProps>(props)

    return {
      id,
      parentId,
      dir: locale.value.dir,
      locale: locale.value.locale,
      value: localeProps.modelValue,
      getRootNode: env?.value.getRootNode,
      field: field?.value,
      ...cleanProps(localeProps),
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
  return computed(() => ({ ...datePicker.connect(service, normalizeProps), id: service.scope.id }))
}

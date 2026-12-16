import * as colorPicker from '@zag-js/color-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './color-picker.types.ts'

export interface UseColorPickerProps extends Optional<
  Omit<colorPicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {
  /**
   * The v-model value of the color picker
   */
  modelValue?: colorPicker.Color
}

export interface UseColorPickerReturn extends ComputedRef<colorPicker.Api<PropTypes> & { id: string | undefined }> {}

export const useColorPicker = (
  props: MaybeRefOrGetter<UseColorPickerProps> = {},
  emit?: EmitFn<RootEmits>,
): UseColorPickerReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<colorPicker.Props>(() => {
    const localProps = toValue<UseColorPickerProps>(props)

    return {
      id,
      parentId,
      ids: {
        label: field?.value.ids.label,
        hiddenInput: field?.value.ids.control,
      },
      dir: locale.value.dir,
      value: localProps.modelValue,
      getRootNode: env?.value.getRootNode,
      field: field?.value,
      ...cleanProps(localProps),
      onOpenChange(details) {
        emit?.('openChange', details)
        emit?.('update:open', details.open)
        localProps.onOpenChange?.(details)
      },
      onValueChange(details) {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localProps.onValueChange?.(details)
      },
      onFormatChange: (details) => {
        emit?.('formatChange', details)
        emit?.('update:format', details.format)
        localProps.onFormatChange?.(details)
      },
      onValueChangeEnd: (details) => {
        emit?.('valueChangeEnd', details)
        localProps.onValueChangeEnd?.(details)
      },
    }
  })

  const service = useMachine(colorPicker.machine, context)
  return computed(() => ({ ...colorPicker.connect(service, normalizeProps), id: service.scope.id }))
}

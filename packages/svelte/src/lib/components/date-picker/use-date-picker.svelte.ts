import type { Accessor, Optional } from '$lib/types.js'
import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.js'
import { useFieldContext } from '../field/index.js'
import { useFieldsetContext } from '../fieldset/index.js'

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseDatePickerReturn extends Accessor<datePicker.Api<PropTypes>> {}

export const useDatePicker = (props?: MaybeFunction<UseDatePickerProps>): UseDatePickerReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const field = useFieldContext()
  const fieldset = useFieldsetContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    const fieldContext = field?.()
    const fieldsetContext = fieldset?.()
    const machineId = resolvedProps?.id ?? ''

    return {
      dir: locale().dir,
      locale: locale().locale,
      disabled: fieldContext?.disabled ?? fieldsetContext?.disabled,
      readOnly: fieldContext?.readOnly,
      required: fieldContext?.required,
      invalid: fieldContext?.invalid ?? fieldsetContext?.invalid,
      getRootNode: env().getRootNode,
      ...resolvedProps,
      ids: fieldContext
        ? {
            label: (index: number) => (index === 0 ? fieldContext.ids.label : `datepicker:${machineId}:label:${index}`),
            input: (index: number) =>
              index === 0 ? fieldContext.ids.control : `datepicker:${machineId}:input:${index}`,
            ...resolvedProps?.ids,
          }
        : resolvedProps?.ids,
    }
  })

  const service = useMachine(datePicker.machine, () => machineProps)
  const api = $derived(datePicker.connect(service, normalizeProps))

  return () => api
}

import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useFieldContext } from '../field/index.tsx'
import { useFieldsetContext } from '../fieldset/index.tsx'

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseDatePickerReturn extends Accessor<datePicker.Api<PropTypes>> {}

export const useDatePicker = (props?: MaybeAccessor<UseDatePickerProps>): UseDatePickerReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const field = useFieldContext()
  const fieldset = useFieldsetContext()

  const machineProps = createMemo<datePicker.Props>(() => {
    const resolvedProps = runIfFn(props)
    const fieldContext = field?.()
    const fieldsetContext = fieldset?.()
    const machineId = resolvedProps?.id ?? id

    return {
      id,
      dir: locale().dir,
      locale: locale().locale,
      disabled: fieldContext?.disabled ?? fieldsetContext?.disabled,
      readOnly: fieldContext?.readOnly,
      required: fieldContext?.required,
      invalid: fieldContext?.invalid ?? fieldsetContext?.invalid,
      getRootNode: environment().getRootNode,
      ...resolvedProps,
      ids: fieldContext
        ? {
            label: (index) => (index === 0 ? fieldContext.ids.label : `datepicker:${machineId}:label:${index}`),
            input: (index) => (index === 0 ? fieldContext.ids.control : `datepicker:${machineId}:input:${index}`),
            ...resolvedProps?.ids,
          }
        : resolvedProps?.ids,
    }
  })

  const service = useMachine(datePicker.machine, machineProps)
  return createMemo(() => datePicker.connect(service, normalizeProps))
}

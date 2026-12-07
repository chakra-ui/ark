'use client'

import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'
import { useFieldsetContext } from '../fieldset/index.ts'

export interface UseDatePickerProps extends Optional<Omit<datePicker.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseDatePickerReturn extends datePicker.Api<PropTypes> {}

export const useDatePicker = (props?: UseDatePickerProps): UseDatePickerReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir, locale } = useLocaleContext()
  const field = useFieldContext()
  const fieldset = useFieldsetContext()
  const machineId = props?.id ?? id

  const machineProps: datePicker.Props = {
    id,
    dir,
    locale,
    disabled: field?.disabled ?? fieldset?.disabled,
    readOnly: field?.readOnly,
    required: field?.required,
    invalid: field?.invalid ?? fieldset?.invalid,
    getRootNode,
    ...props,
    ids: field
      ? {
          label: (index) => (index === 0 ? field.ids.label : `datepicker:${machineId}:label:${index}`),
          input: (index) => (index === 0 ? field.ids.control : `datepicker:${machineId}:input:${index}`),
          ...props?.ids,
        }
      : props?.ids,
  }

  const service = useMachine(datePicker.machine, machineProps)
  return datePicker.connect(service, normalizeProps)
}

'use client'

import { isInternalChangeEvent } from '@zag-js/dom-query'
import * as radio from '@zag-js/radio-group'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldsetContext } from '../fieldset/index.ts'

export interface UseRadioGroupProps extends Optional<Omit<radio.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseRadioGroupReturn extends radio.Api<PropTypes> {}

export const useRadioGroup = (props?: UseRadioGroupProps): UseRadioGroupReturn => {
  const fieldset = useFieldsetContext()
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: radio.Props = {
    id,
    ids: {
      label: fieldset?.ids?.legend,
    },
    dir,
    disabled: fieldset?.disabled,
    invalid: fieldset?.invalid,
    getRootNode,
    ...props,
  }

  const service = useMachine(radio.machine, machineProps)
  const api = radio.connect(service, normalizeProps)

  if (machineProps.value === undefined) return api

  return {
    ...api,
    getItemHiddenInputProps(itemProps) {
      const { defaultChecked, ...inputProps } = api.getItemHiddenInputProps(itemProps)
      return {
        ...inputProps,
        // React restores the native group if the controlled value does not change.
        checked: defaultChecked,
        onClick: undefined,
        onChange(event) {
          if (event.currentTarget.checked && !isInternalChangeEvent(event.nativeEvent)) {
            service.send({ type: 'SET_VALUE', value: itemProps.value, isTrusted: true })
          }
        },
      }
    },
  }
}

'use client'

import * as pinInput from '@zag-js/pin-input'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UsePinInputProps extends Optional<Omit<pinInput.Props, 'dir' | 'field' | 'getRootNode'>, 'id'> {}
export interface UsePinInputReturn extends pinInput.Api<PropTypes> {}

export const usePinInput = (props: UsePinInputProps): UsePinInputReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: pinInput.Props = {
    id,
    ids: {
      label: field?.ids.label,
      hiddenInput: field?.ids.control,
    },
    disabled: field?.disabled,
    readOnly: field?.readOnly,
    required: field?.required,
    invalid: field?.invalid,
    dir,
    getRootNode,
    field,
    ...props,
  }

  const service = useMachine(pinInput.machine, machineProps)
  return pinInput.connect(service, normalizeProps)
}

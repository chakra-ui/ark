'use client'

import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import * as signaturePad from '@zag-js/signature-pad'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseSignaturePadProps extends Optional<
  Omit<signaturePad.Props, 'dir' | 'field' | 'getRootNode'>,
  'id'
> {}
export interface UseSignaturePadReturn extends signaturePad.Api<PropTypes> {}

export const useSignaturePad = (props?: UseSignaturePadProps): UseSignaturePadReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: signaturePad.Props = {
    id,
    ids: {
      label: field?.ids.label,
      hiddenInput: field?.ids.control,
    },
    dir,
    disabled: field?.disabled,
    invalid: field?.invalid,
    readOnly: field?.readOnly,
    required: field?.required,
    getRootNode,
    field,
    ...props,
  }

  const service = useMachine(signaturePad.machine, machineProps)
  return signaturePad.connect(service, normalizeProps)
}

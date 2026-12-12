'use client'

import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import * as tagsInput from '@zag-js/tags-input'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseTagsInputProps extends Optional<Omit<tagsInput.Props, 'dir' | 'field' | 'getRootNode'>, 'id'> {}
export interface UseTagsInputReturn extends tagsInput.Api<PropTypes> {}

export const useTagsInput = (props?: UseTagsInputProps): UseTagsInputReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: tagsInput.Props = {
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
    field,
    getRootNode,
    ...props,
  }

  const service = useMachine(tagsInput.machine, machineProps)
  return tagsInput.connect(service, normalizeProps)
}

'use client'

import * as fileUpload from '@zag-js/file-upload'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseFileUploadProps extends Optional<Omit<fileUpload.Props, 'dir' | 'field' | 'getRootNode'>, 'id'> {}
export interface UseFileUploadReturn extends fileUpload.Api<PropTypes> {}

export const useFileUpload = (props?: UseFileUploadProps): UseFileUploadReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir, locale } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: fileUpload.Props = {
    id,
    ids: {
      label: field?.ids.label,
      hiddenInput: field?.ids.control,
    },
    dir,
    disabled: field?.disabled,
    locale,
    readOnly: field?.readOnly,
    required: field?.required,
    invalid: field?.invalid,
    getRootNode,
    field,
    ...props,
  }

  const service = useMachine(fileUpload.machine, machineProps)
  return fileUpload.connect(service, normalizeProps)
}

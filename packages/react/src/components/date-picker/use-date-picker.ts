'use client'

import * as datePicker from '@zag-js/date-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseDatePickerProps extends Optional<
  Omit<datePicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {}

export interface UseDatePickerReturn extends datePicker.Api<PropTypes> {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useDatePicker = (props?: UseDatePickerProps): UseDatePickerReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir, locale } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: datePicker.Props = {
    parentId,
    dir,
    locale,
    getRootNode,
    field,
    ...props,
    id: props?.id ?? id,
  }

  const service = useMachine(datePicker.machine, machineProps)
  return { ...datePicker.connect(service, normalizeProps), id: service.scope.id }
}

'use client'

import * as colorPicker from '@zag-js/color-picker'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseColorPickerProps extends Optional<
  Omit<colorPicker.Props, 'dir' | 'field' | 'getRootNode' | 'parentId'>,
  'id'
> {}

export interface UseColorPickerReturn extends colorPicker.Api<PropTypes> {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useColorPicker = (props?: UseColorPickerProps): UseColorPickerReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const field = useFieldContext()

  const machineProps: colorPicker.Props = {
    parentId,
    ids: {
      label: field?.ids.label,
      hiddenInput: field?.ids.control,
    },
    dir,
    getRootNode,
    field,
    ...props,
    id: props?.id ?? id,
  }

  const service = useMachine(colorPicker.machine, machineProps)
  return { ...colorPicker.connect(service, normalizeProps), id: service.scope.id }
}

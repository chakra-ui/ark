'use client'

import * as dialog from '@zag-js/dialog'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'

export interface UseDialogProps extends Optional<Omit<dialog.Props, 'getRootNode' | 'dir' | 'parentId'>, 'id'> {}

export interface UseDialogReturn extends dialog.Api<PropTypes> {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useDialog = (props?: UseDialogProps): UseDialogReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: dialog.Props = {
    parentId,
    getRootNode,
    dir,
    ...props,
    id: props?.id ?? id,
  }

  const service = useMachine(dialog.machine, machineProps)
  return { ...dialog.connect(service, normalizeProps), id: service.scope.id }
}

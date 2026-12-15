'use client'

import * as popover from '@zag-js/popover'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'

export interface UsePopoverProps extends Optional<Omit<popover.Props, 'dir' | 'getRootNode' | 'parentId'>, 'id'> {}

export interface UsePopoverReturn extends popover.Api<PropTypes> {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const usePopover = (props?: UsePopoverProps): UsePopoverReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: popover.Props = {
    parentId,
    dir,
    getRootNode,
    ...props,
    id: props?.id ?? id,
  }

  const service = useMachine(popover.machine, machineProps)
  return { ...popover.connect(service, normalizeProps), id: service.scope.id }
}

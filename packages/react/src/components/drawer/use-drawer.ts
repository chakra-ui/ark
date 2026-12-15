'use client'

import * as drawer from '@zag-js/drawer'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'
import { useDrawerStackStore } from './use-drawer-stack-store.ts'

export interface UseDrawerProps extends Optional<
  Omit<drawer.Props, 'dir' | 'getRootNode' | 'defaultSnapPoint' | 'parentId'>,
  'id'
> {
  defaultSnapPoint?: drawer.SnapPoint | undefined
}
export interface UseDrawerReturn extends drawer.Api<PropTypes> {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useDrawer = (props?: UseDrawerProps): UseDrawerReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const stack = useDrawerStackStore()

  const context = {
    parentId,
    dir,
    getRootNode,
    stack,
    ...props,
    id: props?.id ?? id,
  }

  const service = useMachine(drawer.machine, context as any)
  return { ...drawer.connect(service, normalizeProps), id: service.scope.id }
}

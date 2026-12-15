'use client'

import * as menu from '@zag-js/menu'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { Optional } from '../../types.ts'
import { useMenubarContext } from '../menubar/use-menubar-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface UseMenuProps extends Optional<
  Omit<menu.Props, 'dir' | 'getRootNode' | 'menubar' | 'parentId'>,
  'id'
> {}
export interface UseMenuReturn {
  /**
   * The id of the popup's machine, passed to nested popups as their parent.
   */
  id: string | undefined
  api: menu.Api<PropTypes>
  service: menu.Service
}

export const useMenu = (props?: UseMenuProps): UseMenuReturn => {
  const id = useId()
  const parentId = usePopupParentContext()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const parentMenu = useMenuContext()
  const menubar = useMenubarContext()

  const machineProps: menu.Props = {
    parentId,
    dir,
    getRootNode,
    ...props,
    id: props?.id ?? id,
    menubar: parentMenu ? undefined : menubar?.getMenuContext(),
  }

  const service = useMachine(menu.machine, machineProps)
  const api = menu.connect(service, normalizeProps)

  return { api, service, id: service.scope.id }
}

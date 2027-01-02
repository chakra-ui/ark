import * as menu from '@zag-js/menu'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId, untrack } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useMenubarContext } from '../menubar/use-menubar-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface UseMenuProps extends Optional<
  Omit<menu.Props, 'dir' | 'getRootNode' | 'menubar' | 'parentId'>,
  'id'
> {}
export interface UseMenuReturn {
  api: Accessor<menu.Api<PropTypes>>
  service: menu.Service
  /**
   * The id of the menu's machine, passed to nested popups as their parent.
   */
  id: string | undefined
}

export const useMenu = (props?: MaybeAccessor<UseMenuProps>): UseMenuReturn => {
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const parentMenu = useMenuContext()
  const menubar = useMenubarContext()

  const machineProps = createMemo(() => ({
    parentId,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
    menubar: parentMenu?.() ? undefined : menubar?.().getMenuContext(),
  }))

  const service = useMachine(menu.machine, machineProps)
  const api = createMemo(() => menu.connect(service, normalizeProps))

  return {
    api,
    service,
    id: untrack(() => service.scope.id),
  }
}

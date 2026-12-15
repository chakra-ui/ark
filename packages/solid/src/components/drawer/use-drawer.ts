import * as drawer from '@zag-js/drawer'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useDrawerStackStore } from './use-drawer-stack-store.ts'

export interface UseDrawerProps extends Optional<
  Omit<drawer.Props, 'dir' | 'getRootNode' | 'defaultSnapPoint' | 'parentId'>,
  'id'
> {
  defaultSnapPoint?: drawer.SnapPoint | undefined
}
export interface UseDrawerReturn extends Accessor<drawer.Api<PropTypes> & { id: string | undefined }> {}

export const useDrawer = (props?: MaybeAccessor<UseDrawerProps>): UseDrawerReturn => {
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const stack = useDrawerStackStore()

  const machineProps = createMemo(() => ({
    parentId,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    stack,
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
  }))

  const service = useMachine(drawer.machine, machineProps)
  return createMemo(() => ({ ...drawer.connect(service, normalizeProps), id: service.scope.id }))
}

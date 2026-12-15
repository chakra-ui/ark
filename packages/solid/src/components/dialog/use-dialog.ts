import * as dialog from '@zag-js/dialog'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UseDialogProps extends Optional<Omit<dialog.Props, 'dir' | 'getRootNode' | 'parentId'>, 'id'> {}
export interface UseDialogReturn extends Accessor<dialog.Api<PropTypes> & { id: string | undefined }> {}

export const useDialog = (props?: MaybeAccessor<UseDialogProps>): UseDialogReturn => {
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const machineProps = createMemo<dialog.Props>(() => ({
    parentId,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
  }))

  const service = useMachine(dialog.machine, machineProps)
  return createMemo(() => ({ ...dialog.connect(service, normalizeProps), id: service.scope.id }))
}

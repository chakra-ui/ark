import * as popover from '@zag-js/popover'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import { usePopupParentContext } from '../../utils/popup-parent.ts'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UsePopoverProps extends Optional<Omit<popover.Props, 'dir' | 'getRootNode' | 'parentId'>, 'id'> {}
export interface UsePopoverReturn extends Accessor<popover.Api<PropTypes> & { id: string | undefined }> {}

export const usePopover = (props?: MaybeAccessor<UsePopoverProps>): UsePopoverReturn => {
  const id = createUniqueId()
  const parentId = usePopupParentContext()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const machineProps = createMemo<popover.Props>(() => ({
    parentId,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
    id: runIfFn(props)?.id ?? id,
  }))

  const service = useMachine(popover.machine, machineProps)
  return createMemo(() => ({ ...popover.connect(service, normalizeProps), id: service.scope.id }))
}

import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import * as toolbar from '@zag-js/toolbar'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UseToolbarProps extends Optional<Omit<toolbar.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseToolbarReturn extends Accessor<toolbar.Api<PropTypes>> {}

export const useToolbar = (props?: MaybeAccessor<UseToolbarProps>): UseToolbarReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const machineProps = createMemo<toolbar.Props>(() => ({
    id,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
  }))

  const service = useMachine(toolbar.machine, machineProps)
  return createMemo(() => toolbar.connect(service, normalizeProps))
}

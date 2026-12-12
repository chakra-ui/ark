import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UseSegmentGroupProps extends Optional<
  Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode'>,
  'id'
> {}
export interface UseSegmentGroupReturn extends Accessor<segmentGroup.Api<PropTypes>> {}

export const useSegmentGroup = (props?: MaybeAccessor<UseSegmentGroupProps>): UseSegmentGroupReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const machineProps = createMemo<segmentGroup.Props>(() => ({
    id,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
  }))

  const service = useMachine(segmentGroup.machine, machineProps)
  return createMemo(() => segmentGroup.connect(service, normalizeProps))
}

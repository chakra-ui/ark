import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'

export interface UseSegmentGroupProps extends Optional<
  Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode' | 'toolbar'>,
  'id'
> {}
export interface UseSegmentGroupReturn extends Accessor<segmentGroup.Api<PropTypes>> {}

const rootPart = segmentGroup.anatomy.build().root

export const useSegmentGroup = (props?: MaybeAccessor<UseSegmentGroupProps>): UseSegmentGroupReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const toolbar = useGroupToolbar({ id: () => runIfFn(props)?.id ?? id, part: rootPart })

  const machineProps = createMemo<segmentGroup.Props>(() => ({
    id,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    toolbar: toolbar(),
    ...runIfFn(props),
  }))

  const service = useMachine(segmentGroup.machine, machineProps)
  return createMemo(() => {
    const api = segmentGroup.connect(service, normalizeProps)
    const parent = toolbar()
    if (!parent) return api

    return {
      ...api,
      getItemProps: (props) =>
        mergeProps(
          api.getItemProps(props),
          parent.getItemProps({ value: props.value, disabled: api.getItemState(props).disabled }),
        ),
    }
  })
}

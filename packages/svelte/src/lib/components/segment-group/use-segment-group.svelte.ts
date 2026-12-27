import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Accessor, Optional } from '../../types.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.svelte.ts'

export interface UseSegmentGroupProps extends Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode' | 'toolbar'> {}
export interface UseSegmentGroupReturn extends Accessor<segmentGroup.Api<PropTypes>> {}

const rootPart = segmentGroup.anatomy.build().root

export const useSegmentGroup = (props: MaybeFunction<UseSegmentGroupProps>): UseSegmentGroupReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const toolbar = useGroupToolbar({ id: () => runIfFn(props).id, part: rootPart })

  const resolvedProps = $derived.by(() => {
    const localProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      toolbar: toolbar(),
      ...localProps,
    }
  })

  const service = useMachine(segmentGroup.machine, () => resolvedProps)
  const api = $derived.by(() => {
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
  return () => api
}

import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/solid'
import * as toggleGroup from '@zag-js/toggle-group'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'

export interface UseToggleGroupProps extends Optional<
  Omit<toggleGroup.Props, 'dir' | 'getRootNode' | 'toolbar'>,
  'id'
> {}
export interface UseToggleGroupReturn extends Accessor<toggleGroup.Api<PropTypes>> {}

const rootPart = toggleGroup.anatomy.build().root

export const useToggleGroup = (props?: MaybeAccessor<UseToggleGroupProps>): UseToggleGroupReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const toolbar = useGroupToolbar({ id: () => runIfFn(props)?.id ?? id, part: rootPart })

  const machineProps = createMemo<toggleGroup.Props>(() => ({
    id,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    toolbar: toolbar(),
    ...runIfFn(props),
  }))

  const service = useMachine(toggleGroup.machine, machineProps)
  return createMemo(() => {
    const api = toggleGroup.connect(service, normalizeProps)
    const parent = toolbar()
    if (!parent || runIfFn(props)?.rovingFocus === false) return api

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

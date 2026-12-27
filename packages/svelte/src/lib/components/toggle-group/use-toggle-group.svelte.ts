import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/svelte'
import * as toggleGroup from '@zag-js/toggle-group'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.svelte.ts'

export interface UseToggleGroupProps extends Omit<toggleGroup.Props, 'dir' | 'getRootNode' | 'toolbar'> {}

export interface UseToggleGroupReturn extends Accessor<toggleGroup.Api<PropTypes>> {}

const rootPart = toggleGroup.anatomy.build().root

export const useToggleGroup = (props: MaybeFunction<UseToggleGroupProps>): UseToggleGroupReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()
  const toolbar = useGroupToolbar({ id: () => runIfFn(props).id, part: rootPart })

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      toolbar: toolbar(),
      ...resolvedProps,
    }
  })

  const service = useMachine(toggleGroup.machine, () => machineProps)

  const api = $derived.by(() => {
    const api = toggleGroup.connect(service, normalizeProps)
    const parent = toolbar()
    if (!parent || runIfFn(props).rovingFocus === false) return api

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

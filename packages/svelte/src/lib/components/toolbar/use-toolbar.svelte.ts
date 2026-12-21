import { useEnvironmentContext } from '$lib/providers/environment'
import { useLocaleContext } from '$lib/providers/locale'
import type { Accessor } from '$lib/types'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import * as toolbar from '@zag-js/toolbar'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'

export interface UseToolbarProps extends Omit<toolbar.Props, 'dir' | 'getRootNode'> {}

export interface UseToolbarReturn extends Accessor<toolbar.Api<PropTypes>> {}

export const useToolbar = (props: MaybeFunction<UseToolbarProps>): UseToolbarReturn => {
  const env = useEnvironmentContext()
  const locale = useLocaleContext()

  const machineProps = $derived.by(() => {
    const resolvedProps = runIfFn(props)
    return {
      dir: locale().dir,
      getRootNode: env().getRootNode,
      ...resolvedProps,
    }
  })

  const service = useMachine(toolbar.machine, () => machineProps)

  const api = $derived(toolbar.connect(service, normalizeProps))

  return () => api
}

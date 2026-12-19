import type { Accessor } from '$lib/types.js'
import * as infiniteScroll from '@zag-js/infinite-scroll'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.js'

export interface UseInfiniteScrollProps extends Omit<infiniteScroll.Props, 'dir' | 'getRootNode'> {}

export interface UseInfiniteScrollReturn extends Accessor<infiniteScroll.Api<PropTypes>> {}

export const useInfiniteScroll = (props: MaybeFunction<UseInfiniteScrollProps>): UseInfiniteScrollReturn => {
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

  const service = useMachine(infiniteScroll.machine, () => machineProps)
  const api = $derived(infiniteScroll.connect(service, normalizeProps))

  return () => api
}

import * as infiniteScroll from '@zag-js/infinite-scroll'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import { runIfFn } from '../../utils/run-if-fn.ts'

export interface UseInfiniteScrollProps extends Optional<Omit<infiniteScroll.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseInfiniteScrollReturn extends Accessor<infiniteScroll.Api<PropTypes>> {}

export const useInfiniteScroll = (props: MaybeAccessor<UseInfiniteScrollProps>): UseInfiniteScrollReturn => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()

  const machineProps = createMemo(() => ({
    id,
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    ...runIfFn(props),
  }))

  const service = useMachine(infiniteScroll.machine, machineProps)
  return createMemo(() => infiniteScroll.connect<PropTypes>(service, normalizeProps))
}

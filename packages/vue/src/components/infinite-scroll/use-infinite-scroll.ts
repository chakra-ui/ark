import * as infiniteScroll from '@zag-js/infinite-scroll'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'

export interface UseInfiniteScrollProps extends Optional<Omit<infiniteScroll.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseInfiniteScrollReturn extends ComputedRef<infiniteScroll.Api<PropTypes>> {}

export const useInfiniteScroll = (props: MaybeRefOrGetter<UseInfiniteScrollProps>): UseInfiniteScrollReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<infiniteScroll.Props>(() => {
    const localProps = toValue<UseInfiniteScrollProps>(props)

    return {
      id,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localProps),
    }
  })

  const service = useMachine(infiniteScroll.machine, context)
  return computed(() => infiniteScroll.connect(service, normalizeProps))
}

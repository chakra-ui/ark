import * as toc from '@zag-js/toc'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { RootEmits } from './toc.types.ts'

export interface UseTocProps extends Optional<Omit<toc.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseTocApi extends toc.Api<PropTypes> {}

export interface UseTocReturn extends ComputedRef<UseTocApi> {}

export const useToc = (props: MaybeRefOrGetter<UseTocProps>, emits?: EmitFn<RootEmits>): UseTocReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<toc.Props>(() => {
    const localProps = toValue<UseTocProps>(props)

    return {
      id,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localProps),
      onActiveChange: (details) => {
        emits?.('activeChange', details)
        emits?.('update:activeIds', details.activeIds)
        localProps.onActiveChange?.(details)
      },
    }
  })

  const service = useMachine(toc.machine, context)
  return computed(() => toc.connect(service, normalizeProps))
}

import * as toolbar from '@zag-js/toolbar'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'

export interface UseToolbarProps extends Optional<Omit<toolbar.Props, 'dir' | 'getRootNode'>, 'id'> {}

export interface UseToolbarReturn extends ComputedRef<toolbar.Api<PropTypes>> {}

export const useToolbar = (props: MaybeRefOrGetter<UseToolbarProps> = {}): UseToolbarReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<toolbar.Props>(() => {
    const localProps = toValue<UseToolbarProps>(props)

    return {
      id,
      dir: locale.value.dir,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localProps),
    }
  })

  const service = useMachine(toolbar.machine, context)
  return computed(() => toolbar.connect(service, normalizeProps))
}

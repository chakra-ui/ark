import * as meter from '@zag-js/meter'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'

export interface UseMeterProps extends Optional<Omit<meter.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseMeterReturn extends ComputedRef<meter.Api<PropTypes>> {}

export const useMeter = (props: MaybeRefOrGetter<UseMeterProps> = {}): UseMeterReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<meter.Props>(() => {
    const localeProps = toValue<UseMeterProps>(props)

    return {
      id,
      dir: locale.value.dir,
      locale: locale.value.locale,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
    }
  })

  const service = useMachine(meter.machine, context)
  return computed(() => meter.connect(service, normalizeProps))
}

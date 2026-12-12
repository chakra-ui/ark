import * as numberFlow from '@zag-js/number-flow'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { RootEmits } from './number-flow.types.ts'

export interface UseNumberFlowProps extends Optional<Omit<numberFlow.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseNumberFlowReturn extends ComputedRef<numberFlow.Api<PropTypes>> {}

export const useNumberFlow = (
  props: MaybeRefOrGetter<UseNumberFlowProps> = {},
  emit?: EmitFn<RootEmits>,
): UseNumberFlowReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<numberFlow.Props>(() => {
    const localeProps = toValue<UseNumberFlowProps>(props)

    return {
      id,
      dir: locale.value.dir,
      locale: locale.value.locale,
      getRootNode: env?.value.getRootNode,
      ...cleanProps(localeProps),
      onSpinStart: (details) => {
        emit?.('spinStart', details)
        localeProps.onSpinStart?.(details)
      },
      onSpinEnd: (details) => {
        emit?.('spinEnd', details)
        localeProps.onSpinEnd?.(details)
      },
    }
  })

  const service = useMachine(numberFlow.machine, context)
  return computed(() => numberFlow.connect(service, normalizeProps))
}

import * as angleSlider from '@zag-js/angle-slider'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type EmitFn, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { RootEmits } from './angle-slider.types.ts'

export interface UseAngleSliderProps extends Optional<Omit<angleSlider.Props, 'field'>, 'id'> {
  /**
   * The v-model value of the angle slider
   */
  modelValue?: angleSlider.Props['value']
}
export interface UseAngleSliderReturn extends ComputedRef<angleSlider.Api<PropTypes>> {}

export const useAngleSlider = (
  props: MaybeRefOrGetter<UseAngleSliderProps> = {},
  emit?: EmitFn<RootEmits>,
): UseAngleSliderReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)

  const context = computed<angleSlider.Props>(() => {
    const localProps = toValue<UseAngleSliderProps>(props)
    return {
      id,
      dir: locale?.value.dir,
      getRootNode: env?.value.getRootNode,
      value: localProps.modelValue,
      ...cleanProps(localProps),
      onValueChange: (details) => {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localProps.onValueChange?.(details)
      },
      onValueChangeEnd: (details) => {
        emit?.('valueChangeEnd', details)
        localProps.onValueChangeEnd?.(details)
      },
    }
  })

  const service = useMachine(angleSlider.machine, context)
  return computed(() => angleSlider.connect(service, normalizeProps))
}

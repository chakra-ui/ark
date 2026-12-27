import * as toggleGroup from '@zag-js/toggle-group'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'
import type { RootEmits } from './toggle-group.ts'

export interface UseToggleGroupProps extends Optional<
  Omit<toggleGroup.Props, 'dir' | 'getRootNode' | 'toolbar'>,
  'id'
> {
  /**
   * The v-model value of the toggle group
   */
  modelValue?: toggleGroup.Props['value']
}

export interface UseToggleGroupReturn extends ComputedRef<toggleGroup.Api<PropTypes>> {}

const rootPart = toggleGroup.anatomy.build().root

export const useToggleGroup = (
  props: MaybeRefOrGetter<UseToggleGroupProps> = {},
  emit?: EmitFn<RootEmits>,
): UseToggleGroupReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const toolbar = useGroupToolbar({ id: () => toValue(props).id ?? id, part: rootPart })

  const context = computed<toggleGroup.Props>(() => {
    const localProps = toValue<UseToggleGroupProps>(props)

    return {
      id,
      dir: locale.value.dir,
      value: localProps.modelValue,
      getRootNode: env?.value.getRootNode,
      toolbar: toolbar.value,
      ...cleanProps(localProps),
      onValueChange: (details) => {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localProps.onValueChange?.(details)
      },
    }
  })

  const service = useMachine(toggleGroup.machine, context)
  return computed(() => {
    const api = toggleGroup.connect(service, normalizeProps)
    const parent = toolbar.value
    if (!parent || toValue(props).rovingFocus === false) return api

    return {
      ...api,
      getItemProps: (props) =>
        mergeProps(
          api.getItemProps(props),
          parent.getItemProps({ value: props.value, disabled: api.getItemState(props).disabled }),
        ),
    }
  })
}

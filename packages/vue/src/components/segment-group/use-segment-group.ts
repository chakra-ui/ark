import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRefOrGetter, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'
import type { RootEmits } from './segment-group.types.ts'

export interface UseSegmentGroupProps extends Optional<
  Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode' | 'toolbar'>,
  'id'
> {
  /**
   * The v-model value of the segment group
   */
  modelValue?: segmentGroup.Props['value']
}

export interface UseSegmentGroupReturn extends ComputedRef<segmentGroup.Api<PropTypes>> {}

const rootPart = segmentGroup.anatomy.build().root

export const useSegmentGroup = (
  props: MaybeRefOrGetter<UseSegmentGroupProps> = {},
  emit?: EmitFn<RootEmits>,
): UseSegmentGroupReturn => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const toolbar = useGroupToolbar({ id: () => toValue(props).id ?? id, part: rootPart })

  const context = computed<segmentGroup.Props>(() => {
    const localProps = toValue<UseSegmentGroupProps>(props)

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

  const service = useMachine(segmentGroup.machine, context)
  return computed(() => {
    const api = segmentGroup.connect(service, normalizeProps)
    const parent = toolbar.value
    if (!parent) return api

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

import * as cascadeSelect from '@zag-js/cascade-select'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/vue'
import { type ComputedRef, type MaybeRef, computed, toValue, useId } from 'vue'
import { DEFAULT_ENVIRONMENT, DEFAULT_LOCALE, useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { EmitFn, Optional } from '../../types.ts'
import { cleanProps } from '../../utils/clean-props.ts'
import type { TreeCollection, TreeNode as CascadeSelectNode } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'
import type { RootEmits } from './cascade-select.types.ts'

export interface UseCascadeSelectProps<T extends CascadeSelectNode> extends Optional<
  Omit<cascadeSelect.Props<T>, 'dir' | 'field' | 'getRootNode' | 'collection'>,
  'id'
> {
  /**
   * The model value of the select
   */
  modelValue?: cascadeSelect.Props<T>['value']
  /**
   * The collection of cascade select nodes
   */
  collection: TreeCollection<T>
}

export interface UseCascadeSelectReturn<T extends CascadeSelectNode> extends ComputedRef<
  cascadeSelect.Api<PropTypes, T>
> {}

export const useCascadeSelect = <T extends CascadeSelectNode>(
  props: MaybeRef<UseCascadeSelectProps<T>>,
  emit?: EmitFn<RootEmits>,
): UseCascadeSelectReturn<T> => {
  const id = useId()
  const env = useEnvironmentContext(DEFAULT_ENVIRONMENT)
  const locale = useLocaleContext(DEFAULT_LOCALE)
  const field = useFieldContext()

  const context = computed<cascadeSelect.Props<T>>(() => {
    const localProps = toValue<UseCascadeSelectProps<T>>(props)

    return {
      id,
      ids: {
        label: field?.value.ids.label,
        hiddenInput: field?.value.ids.control,
      },
      dir: locale.value.dir,
      value: localProps.modelValue,
      getRootNode: env?.value.getRootNode,
      field: field?.value,
      ...cleanProps(localProps),
      onValueChange: (details) => {
        emit?.('valueChange', details)
        emit?.('update:modelValue', details.value)
        localProps.onValueChange?.(details)
      },
      onHighlightChange: (details) => {
        emit?.('highlightChange', details)
        emit?.('update:highlightedValue', details.highlightedValue)
        localProps.onHighlightChange?.(details)
      },
      onOpenChange: (details) => {
        emit?.('openChange', details)
        emit?.('update:open', details.open)
        localProps.onOpenChange?.(details)
      },
    }
  })

  const service = useMachine(cascadeSelect.machine, context)
  return computed(() => cascadeSelect.connect<PropTypes, T>(service, normalizeProps))
}

import { useEnvironmentContext, useLocaleContext } from '$lib/providers'
import type { Accessor } from '$lib/types'
import * as cascadeSelect from '@zag-js/cascade-select'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/svelte'
import { type MaybeFunction, runIfFn } from '@zag-js/utils'
import type { TreeCollection, TreeNode as CascadeSelectNode } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseCascadeSelectProps<T extends CascadeSelectNode> extends Omit<
  cascadeSelect.Props<T>,
  'dir' | 'field' | 'getRootNode' | 'collection'
> {
  /**
   * The collection of cascade select nodes
   */
  collection: TreeCollection<T>
}

export interface UseCascadeSelectReturn<T extends CascadeSelectNode = CascadeSelectNode> extends Accessor<
  cascadeSelect.Api<PropTypes, T>
> {}

export const useCascadeSelect = <T extends CascadeSelectNode>(
  props: MaybeFunction<UseCascadeSelectProps<T>>,
): UseCascadeSelectReturn<T> => {
  const locale = useLocaleContext()
  const env = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps = $derived.by<UseCascadeSelectProps<T>>(() => {
    const resolvedProps = runIfFn(props)
    return {
      ids: {
        label: field?.()?.ids?.label,
        hiddenInput: field?.()?.ids?.control,
      },
      dir: locale().dir,
      getRootNode: env().getRootNode,
      field: field?.(),
      ...resolvedProps,
    }
  })

  const service = useMachine(cascadeSelect.machine, () => machineProps)

  const api = $derived(cascadeSelect.connect<PropTypes, T>(service, normalizeProps))
  return () => api
}

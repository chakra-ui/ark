import * as cascadeSelect from '@zag-js/cascade-select'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/solid'
import { type Accessor, createMemo, createUniqueId } from 'solid-js'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.tsx'
import type { MaybeAccessor, Optional } from '../../types.ts'
import type { TreeCollection, TreeNode as CascadeSelectNode } from '../collection/index.tsx'
import { runIfFn } from '../../utils/run-if-fn.ts'
import { useFieldContext } from '../field/index.tsx'

export interface UseCascadeSelectProps<T extends CascadeSelectNode> extends Optional<
  Omit<cascadeSelect.Props<T>, 'collection' | 'dir' | 'field' | 'getRootNode'>,
  'id'
> {
  /**
   * The collection of cascade select nodes
   */
  collection: TreeCollection<T>
}
export interface UseCascadeSelectReturn<T extends CascadeSelectNode> extends Accessor<
  cascadeSelect.Api<PropTypes, T>
> {}

export const useCascadeSelect = <T extends CascadeSelectNode>(
  props: MaybeAccessor<UseCascadeSelectProps<T>>,
): UseCascadeSelectReturn<T> => {
  const id = createUniqueId()
  const locale = useLocaleContext()
  const environment = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps = createMemo<cascadeSelect.Props<T>>(() => ({
    id,
    ids: {
      label: field?.().ids.label,
      hiddenInput: field?.().ids.control,
    },
    dir: locale().dir,
    getRootNode: environment().getRootNode,
    field: field?.(),
    ...runIfFn(props),
  }))

  const service = useMachine(cascadeSelect.machine, machineProps)
  return createMemo(() => cascadeSelect.connect<PropTypes, T>(service, normalizeProps))
}

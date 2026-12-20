'use client'

import * as cascadeSelect from '@zag-js/cascade-select'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import type { TreeNode as CascadeSelectNode, TreeCollection } from '../collection/index.ts'
import { useFieldContext } from '../field/index.ts'

export interface UseCascadeSelectProps<T extends CascadeSelectNode> extends Optional<
  Omit<cascadeSelect.Props<T>, 'dir' | 'field' | 'getRootNode' | 'collection'>,
  'id'
> {
  /**
   * The collection of cascade select nodes
   */
  collection: TreeCollection<T>
}

export interface UseCascadeSelectReturn<T extends CascadeSelectNode> extends cascadeSelect.Api<PropTypes, T> {}

export const useCascadeSelect = <T extends CascadeSelectNode>(
  props: UseCascadeSelectProps<T>,
): UseCascadeSelectReturn<T> => {
  const id = useId()
  const { dir } = useLocaleContext()
  const { getRootNode } = useEnvironmentContext()
  const field = useFieldContext()

  const machineProps: cascadeSelect.Props<T> = {
    id,
    ids: {
      label: field?.ids.label,
      hiddenInput: field?.ids.control,
    },
    dir,
    getRootNode,
    field,
    ...props,
  }

  const service = useMachine(cascadeSelect.machine, machineProps)
  return cascadeSelect.connect(service, normalizeProps)
}

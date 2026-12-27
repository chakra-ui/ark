'use client'

import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'

export interface UseSegmentGroupProps extends Optional<
  Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode' | 'toolbar'>,
  'id'
> {}
export interface UseSegmentGroupReturn extends segmentGroup.Api<PropTypes> {}

const rootPart = segmentGroup.anatomy.build().root

export const useSegmentGroup = (props?: UseSegmentGroupProps): UseSegmentGroupReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const toolbar = useGroupToolbar({ id: props?.id ?? id, part: rootPart })

  const machineProps: segmentGroup.Props = {
    id,
    dir,
    getRootNode,
    toolbar,
    ...props,
  }

  const service = useMachine(segmentGroup.machine, machineProps)
  const api = segmentGroup.connect(service, normalizeProps)
  if (!toolbar) return api

  return {
    ...api,
    getItemProps: (props) =>
      mergeProps(
        api.getItemProps(props),
        toolbar.getItemProps({ value: props.value, disabled: api.getItemState(props).disabled }),
      ),
  }
}

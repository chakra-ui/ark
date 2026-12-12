'use client'

import * as segmentGroup from '@zag-js/segmented-control'
import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'

export interface UseSegmentGroupProps extends Optional<
  Omit<segmentGroup.Props, 'dir' | 'field' | 'getRootNode'>,
  'id'
> {}
export interface UseSegmentGroupReturn extends segmentGroup.Api<PropTypes> {}

export const useSegmentGroup = (props?: UseSegmentGroupProps): UseSegmentGroupReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: segmentGroup.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(segmentGroup.machine, machineProps)
  return segmentGroup.connect(service, normalizeProps)
}

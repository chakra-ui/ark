'use client'

import { type PropTypes, normalizeProps, useMachine } from '@zag-js/react'
import * as toolbar from '@zag-js/toolbar'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'

export interface UseToolbarProps extends Optional<Omit<toolbar.Props, 'dir' | 'getRootNode'>, 'id'> {}
export interface UseToolbarReturn extends toolbar.Api<PropTypes> {}

export const useToolbar = (props?: UseToolbarProps): UseToolbarReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()

  const machineProps: toolbar.Props = {
    id,
    dir,
    getRootNode,
    ...props,
  }

  const service = useMachine(toolbar.machine, machineProps)
  return toolbar.connect(service, normalizeProps)
}

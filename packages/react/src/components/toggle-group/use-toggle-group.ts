'use client'

import { type PropTypes, mergeProps, normalizeProps, useMachine } from '@zag-js/react'
import * as toggleGroup from '@zag-js/toggle-group'
import { useId } from 'react'
import { useEnvironmentContext, useLocaleContext } from '../../providers/index.ts'
import type { Optional } from '../../types.ts'
import { useGroupToolbar } from '../toolbar/use-group-toolbar.ts'

export interface UseToggleGroupProps extends Optional<
  Omit<toggleGroup.Props, 'dir' | 'getRootNode' | 'toolbar'>,
  'id'
> {}
export interface UseToggleGroupReturn extends toggleGroup.Api<PropTypes> {}

const rootPart = toggleGroup.anatomy.build().root

export const useToggleGroup = (props?: UseToggleGroupProps): UseToggleGroupReturn => {
  const id = useId()
  const { getRootNode } = useEnvironmentContext()
  const { dir } = useLocaleContext()
  const toolbar = useGroupToolbar({ id: props?.id ?? id, part: rootPart })

  const machineProps: toggleGroup.Props = {
    id,
    dir,
    getRootNode,
    toolbar,
    ...props,
  }

  const service = useMachine(toggleGroup.machine, machineProps)
  const api = toggleGroup.connect(service, normalizeProps)
  if (!toolbar || props?.rovingFocus === false) return api

  return {
    ...api,
    getItemProps: (props) =>
      mergeProps(
        api.getItemProps(props),
        toolbar.getItemProps({ value: props.value, disabled: api.getItemState(props).disabled }),
      ),
  }
}

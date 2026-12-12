'use client'

import { type PropTypes, normalizeProps } from '@zag-js/react'
import { GridVirtualizer, type GridVirtualizerOptions } from '@zag-js/virtualizer'
import { useId } from 'react'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseGridVirtualizerProps extends Omit<GridVirtualizerOptions, 'normalizeProps'> {}
export type UseGridVirtualizerReturn = GridVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useGridVirtualizer(props: UseGridVirtualizerProps): UseGridVirtualizerReturn {
  const id = useId()
  return useVirtualizerStore(
    () =>
      new GridVirtualizer<PropTypes>({ observeScrollElementSize: true, ...props, id: props.id ?? id, normalizeProps }),
  )
}

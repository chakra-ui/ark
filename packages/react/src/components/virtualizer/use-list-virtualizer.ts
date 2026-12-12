'use client'

import { type PropTypes, normalizeProps } from '@zag-js/react'
import { ListVirtualizer, type ListVirtualizerOptions } from '@zag-js/virtualizer'
import { useId } from 'react'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseListVirtualizerProps extends Omit<ListVirtualizerOptions, 'normalizeProps'> {}
export type UseListVirtualizerReturn = ListVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useListVirtualizer(props: UseListVirtualizerProps): UseListVirtualizerReturn {
  const id = useId()
  return useVirtualizerStore(
    () =>
      new ListVirtualizer<PropTypes>({ observeScrollElementSize: true, ...props, id: props.id ?? id, normalizeProps }),
  )
}

import { type PropTypes, normalizeProps } from '@zag-js/solid'
import { GridVirtualizer, type GridVirtualizerOptions } from '@zag-js/virtualizer'
import { createUniqueId } from 'solid-js'
import type { MaybeAccessor } from '../../types.ts'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseGridVirtualizerProps extends Omit<GridVirtualizerOptions, 'normalizeProps'> {}
export type UseGridVirtualizerReturn = GridVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useGridVirtualizer(props: MaybeAccessor<UseGridVirtualizerProps>): UseGridVirtualizerReturn {
  const id = createUniqueId()
  return useVirtualizerStore(
    props,
    (options) =>
      new GridVirtualizer<PropTypes>({
        observeScrollElementSize: true,
        ...options,
        id: options.id ?? id,
        normalizeProps,
      }),
  )
}

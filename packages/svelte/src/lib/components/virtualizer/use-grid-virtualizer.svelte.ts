import { type PropTypes, normalizeProps } from '@zag-js/svelte'
import type { MaybeFunction } from '@zag-js/utils'
import { GridVirtualizer, type GridVirtualizerOptions } from '@zag-js/virtualizer'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.svelte.ts'

export interface UseGridVirtualizerProps extends Omit<GridVirtualizerOptions, 'normalizeProps'> {}
export type UseGridVirtualizerReturn = GridVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useGridVirtualizer(props: MaybeFunction<UseGridVirtualizerProps>): UseGridVirtualizerReturn {
  return useVirtualizerStore(
    props,
    (options) => new GridVirtualizer<PropTypes>({ observeScrollElementSize: true, ...options, normalizeProps }),
  )
}

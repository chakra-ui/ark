import { type PropTypes, normalizeProps } from '@zag-js/svelte'
import type { MaybeFunction } from '@zag-js/utils'
import { ListVirtualizer, type ListVirtualizerOptions } from '@zag-js/virtualizer'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.svelte.ts'

export interface UseListVirtualizerProps extends Omit<ListVirtualizerOptions, 'normalizeProps'> {}
export type UseListVirtualizerReturn = ListVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useListVirtualizer(props: MaybeFunction<UseListVirtualizerProps>): UseListVirtualizerReturn {
  return useVirtualizerStore(
    props,
    (options) => new ListVirtualizer<PropTypes>({ observeScrollElementSize: true, ...options, normalizeProps }),
  )
}

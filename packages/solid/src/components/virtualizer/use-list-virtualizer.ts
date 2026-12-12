import { type PropTypes, normalizeProps } from '@zag-js/solid'
import { ListVirtualizer, type ListVirtualizerOptions } from '@zag-js/virtualizer'
import { createUniqueId } from 'solid-js'
import type { MaybeAccessor } from '../../types.ts'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseListVirtualizerProps extends Omit<ListVirtualizerOptions, 'normalizeProps'> {}
export type UseListVirtualizerReturn = ListVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useListVirtualizer(props: MaybeAccessor<UseListVirtualizerProps>): UseListVirtualizerReturn {
  const id = createUniqueId()
  return useVirtualizerStore(
    props,
    (options) =>
      new ListVirtualizer<PropTypes>({
        observeScrollElementSize: true,
        ...options,
        id: options.id ?? id,
        normalizeProps,
      }),
  )
}

import { ListVirtualizer, type ListVirtualizerOptions } from '@zag-js/virtualizer'
import { type PropTypes, normalizeProps } from '@zag-js/vue'
import { type MaybeRefOrGetter, useId } from 'vue'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseListVirtualizerProps extends Omit<ListVirtualizerOptions, 'normalizeProps'> {}
export type UseListVirtualizerReturn = ListVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useListVirtualizer(props: MaybeRefOrGetter<UseListVirtualizerProps>): UseListVirtualizerReturn {
  const id = useId()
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

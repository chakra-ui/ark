import { GridVirtualizer, type GridVirtualizerOptions } from '@zag-js/virtualizer'
import { type PropTypes, normalizeProps } from '@zag-js/vue'
import { type MaybeRefOrGetter, useId } from 'vue'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseGridVirtualizerProps extends Omit<GridVirtualizerOptions, 'normalizeProps'> {}
export type UseGridVirtualizerReturn = GridVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useGridVirtualizer(props: MaybeRefOrGetter<UseGridVirtualizerProps>): UseGridVirtualizerReturn {
  const id = useId()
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

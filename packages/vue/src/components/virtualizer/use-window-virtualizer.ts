import { WindowVirtualizer, type WindowVirtualizerOptions } from '@zag-js/virtualizer'
import { type PropTypes, normalizeProps } from '@zag-js/vue'
import { type MaybeRefOrGetter, useId } from 'vue'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseWindowVirtualizerProps extends Omit<WindowVirtualizerOptions, 'normalizeProps'> {}
export type UseWindowVirtualizerReturn = WindowVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useWindowVirtualizer(props: MaybeRefOrGetter<UseWindowVirtualizerProps>): UseWindowVirtualizerReturn {
  const id = useId()
  return useVirtualizerStore(
    props,
    (options) => new WindowVirtualizer<PropTypes>({ ...options, id: options.id ?? id, normalizeProps }),
  )
}

import { type PropTypes, normalizeProps } from '@zag-js/svelte'
import type { MaybeFunction } from '@zag-js/utils'
import { WindowVirtualizer, type WindowVirtualizerOptions } from '@zag-js/virtualizer'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.svelte.ts'

export interface UseWindowVirtualizerProps extends Omit<WindowVirtualizerOptions, 'normalizeProps'> {}
export type UseWindowVirtualizerReturn = WindowVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useWindowVirtualizer(props: MaybeFunction<UseWindowVirtualizerProps>): UseWindowVirtualizerReturn {
  return useVirtualizerStore(props, (options) => new WindowVirtualizer<PropTypes>({ ...options, normalizeProps }))
}

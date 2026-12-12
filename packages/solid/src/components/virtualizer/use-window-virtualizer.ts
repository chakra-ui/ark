import { type PropTypes, normalizeProps } from '@zag-js/solid'
import { WindowVirtualizer, type WindowVirtualizerOptions } from '@zag-js/virtualizer'
import { createUniqueId } from 'solid-js'
import type { MaybeAccessor } from '../../types.ts'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseWindowVirtualizerProps extends Omit<WindowVirtualizerOptions, 'normalizeProps'> {}
export type UseWindowVirtualizerReturn = WindowVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useWindowVirtualizer(props: MaybeAccessor<UseWindowVirtualizerProps>): UseWindowVirtualizerReturn {
  const id = createUniqueId()
  return useVirtualizerStore(
    props,
    (options) => new WindowVirtualizer<PropTypes>({ ...options, id: options.id ?? id, normalizeProps }),
  )
}

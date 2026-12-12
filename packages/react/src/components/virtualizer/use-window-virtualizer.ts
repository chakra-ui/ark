'use client'

import { type PropTypes, normalizeProps } from '@zag-js/react'
import { WindowVirtualizer, type WindowVirtualizerOptions } from '@zag-js/virtualizer'
import { useId } from 'react'
import { type VirtualizerRef, useVirtualizerStore } from './use-virtualizer-store.ts'

export interface UseWindowVirtualizerProps extends Omit<WindowVirtualizerOptions, 'normalizeProps'> {}
export type UseWindowVirtualizerReturn = WindowVirtualizer<PropTypes> & { ref: VirtualizerRef }

export function useWindowVirtualizer(props: UseWindowVirtualizerProps): UseWindowVirtualizerReturn {
  const id = useId()
  return useVirtualizerStore(() => new WindowVirtualizer<PropTypes>({ ...props, id: props.id ?? id, normalizeProps }))
}

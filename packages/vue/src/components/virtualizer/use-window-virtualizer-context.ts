import type { WindowVirtualizer } from '@zag-js/virtualizer'
import type { PropTypes } from '@zag-js/vue'
import type { ComputedRef } from 'vue'
import { createContext } from '../../utils/create-context.ts'

export interface UseWindowVirtualizerContext extends ComputedRef<WindowVirtualizer<PropTypes>> {}

export const [WindowVirtualizerProvider, useWindowVirtualizerContext] =
  createContext<UseWindowVirtualizerContext>('WindowVirtualizerContext')

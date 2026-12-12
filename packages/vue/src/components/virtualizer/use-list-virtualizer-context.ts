import type { ListVirtualizer } from '@zag-js/virtualizer'
import type { PropTypes } from '@zag-js/vue'
import type { ComputedRef } from 'vue'
import { createContext } from '../../utils/create-context.ts'

export interface UseListVirtualizerContext extends ComputedRef<ListVirtualizer<PropTypes>> {}

export const [ListVirtualizerProvider, useListVirtualizerContext] =
  createContext<UseListVirtualizerContext>('ListVirtualizerContext')

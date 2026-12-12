import type { Accessor } from '$lib/types.js'
import type { PropTypes } from '@zag-js/svelte'
import type { WindowVirtualizer } from '@zag-js/virtualizer'
import { createContext } from '../../utils/create-context.js'

export interface UseWindowVirtualizerContext extends Accessor<WindowVirtualizer<PropTypes>> {}

export const [WindowVirtualizerProvider, useWindowVirtualizerContext] = createContext<UseWindowVirtualizerContext>({
  name: 'WindowVirtualizerContext',
  hookName: 'useWindowVirtualizerContext',
  providerName: '<WindowVirtualizer.Root />',
})

import type { ItemProps } from '@zag-js/cascade-select'
import { createContext } from '../../utils/create-context.ts'

export const [CascadeSelectItemPropsProvider, useCascadeSelectItemPropsContext] = createContext<ItemProps>({
  hookName: 'useCascadeSelectItemPropsContext',
  providerName: '<CascadeSelectItemPropsProvider />',
})

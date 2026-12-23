'use client'

import type { ItemState } from '@zag-js/cascade-select'
import { createContext } from '../../utils/create-context.ts'

export interface UseCascadeSelectItemContext extends ItemState {}

export const [CascadeSelectItemProvider, useCascadeSelectItemContext] = createContext<UseCascadeSelectItemContext>({
  name: 'CascadeSelectItemContext',
  hookName: 'useCascadeSelectItemContext',
  providerName: '<CascadeSelectItemProvider />',
})

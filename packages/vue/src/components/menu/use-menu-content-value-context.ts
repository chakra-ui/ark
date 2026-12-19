import type { ComputedRef } from 'vue'
import { createContext } from '../../utils/create-context.ts'

export type UseMenuContentValueContext = ComputedRef<string | undefined>

export const [MenuContentValueProvider, useMenuContentValueContext] =
  createContext<UseMenuContentValueContext>('MenuContentValueContext')

import { createContext } from '../../utils/create-context.ts'
import type { TreeNode as CascadeSelectNode } from '../collection/index.tsx'
import type { UseCascadeSelectReturn } from './use-cascade-select.ts'

export interface UseCascadeSelectContext<T extends CascadeSelectNode> extends UseCascadeSelectReturn<T> {}

export const [CascadeSelectProvider, useCascadeSelectContext] = createContext<UseCascadeSelectContext<any>>({
  hookName: 'useCascadeSelectContext',
  providerName: '<CascadeSelectProvider />',
})

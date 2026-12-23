'use client'

import { createContext } from '../../utils/create-context.ts'
import type { TreeNode as CascadeSelectNode } from '../collection/index.ts'
import type { UseCascadeSelectReturn } from './use-cascade-select.ts'

export interface UseCascadeSelectContext<T extends CascadeSelectNode> extends UseCascadeSelectReturn<T> {}

export const [CascadeSelectProvider, useCascadeSelectContext] = createContext<
  UseCascadeSelectContext<CascadeSelectNode>
>({
  name: 'CascadeSelectContext',
  hookName: 'useCascadeSelectContext',
  providerName: '<CascadeSelectProvider />',
})

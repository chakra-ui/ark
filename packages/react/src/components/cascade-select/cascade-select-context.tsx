'use client'

import type { TreeNode } from '../collection/index.ts'
import { type UseCascadeSelectContext, useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectContextProps<T extends TreeNode> {
  children: (context: UseCascadeSelectContext<T>) => React.ReactNode
}

export const CascadeSelectContext = <T extends TreeNode>(props: CascadeSelectContextProps<T>) =>
  props.children(useCascadeSelectContext())

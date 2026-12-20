import type { JSX } from '@solidjs/web'
import type { TreeNode } from '../collection/index.tsx'
import { type UseCascadeSelectContext, useCascadeSelectContext } from './use-cascade-select-context.ts'

export interface CascadeSelectContextProps<T extends TreeNode> {
  children: (context: UseCascadeSelectContext<T>) => JSX.Element
}

export const CascadeSelectContext = <T extends TreeNode>(props: CascadeSelectContextProps<T>) =>
  props.children(useCascadeSelectContext())

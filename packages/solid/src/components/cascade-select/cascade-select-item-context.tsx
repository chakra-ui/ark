import type { JSX } from '@solidjs/web'
import { type UseCascadeSelectItemContext, useCascadeSelectItemContext } from './use-cascade-select-item-context.ts'

export interface CascadeSelectItemContextProps {
  children: (context: UseCascadeSelectItemContext) => JSX.Element
}

export const CascadeSelectItemContext = (props: CascadeSelectItemContextProps) =>
  props.children(useCascadeSelectItemContext())

import type { JSX } from '@solidjs/web'
import { type UseToolbarContext, useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarContextProps {
  children: (context: UseToolbarContext) => JSX.Element
}

export const ToolbarContext = (props: ToolbarContextProps) => props.children(useToolbarContext())

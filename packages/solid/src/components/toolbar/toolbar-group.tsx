import { mergeProps } from '@zag-js/solid'
import type { GroupProps } from '@zag-js/toolbar'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarGroupBaseProps extends GroupProps, PolymorphicProps<'div'> {}
export interface ToolbarGroupProps extends Assign<HTMLProps<'div'>, ToolbarGroupBaseProps> {}

export const ToolbarGroup = (props: ToolbarGroupProps) => {
  const [groupProps, restProps] = createSplitProps<GroupProps>()(props, ['value', 'disabled'])
  const api = useToolbarContext()
  const mergedProps = mergeProps(() => api().getGroupProps(groupProps), restProps)

  return <ark.div {...mergedProps} />
}

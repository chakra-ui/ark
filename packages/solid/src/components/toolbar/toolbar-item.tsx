import { mergeProps } from '@zag-js/solid'
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarItemState extends ItemState {}

export interface ToolbarItemBaseProps extends ItemProps, PolymorphicProps<'button', ToolbarItemState> {}
export interface ToolbarItemProps extends Assign<HTMLProps<'button'>, ToolbarItemBaseProps> {}

export const ToolbarItem = (props: ToolbarItemProps) => {
  const [itemProps, restProps] = createSplitProps<ItemProps>()(props, ['value', 'disabled', 'focusableWhenDisabled'])
  const api = useToolbarContext()
  const mergedProps = mergeProps(() => api().getItemProps(itemProps), restProps)

  return <ark.button {...mergedProps} state={api().getItemState(itemProps)} />
}

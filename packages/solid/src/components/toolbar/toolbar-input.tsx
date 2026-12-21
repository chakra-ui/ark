import { mergeProps } from '@zag-js/solid'
import type { ItemProps, ItemState } from '@zag-js/toolbar'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useToolbarContext } from './use-toolbar-context.ts'

export interface ToolbarInputState extends ItemState {}

export interface ToolbarInputBaseProps extends ItemProps, PolymorphicProps<'input', ToolbarInputState> {}
export interface ToolbarInputProps extends Assign<HTMLProps<'input'>, ToolbarInputBaseProps> {}

export const ToolbarInput = (props: ToolbarInputProps) => {
  const [itemProps, restProps] = createSplitProps<ItemProps>()(props, ['value', 'disabled', 'focusableWhenDisabled'])
  const api = useToolbarContext()
  const mergedProps = mergeProps(() => api().getInputProps(itemProps), restProps)

  return <ark.input {...mergedProps} state={api().getItemState(itemProps)} />
}

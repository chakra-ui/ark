import { mergeProps } from '@zag-js/solid'
import type { VirtualItem } from '@zag-js/virtualizer'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useListVirtualizerContext } from './use-list-virtualizer-context.ts'

interface ItemProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}

export interface ListVirtualizerItemBaseProps extends ItemProps, PolymorphicProps<'div'> {}
export interface ListVirtualizerItemProps extends Assign<HTMLProps<'div'>, ListVirtualizerItemBaseProps> {}

const splitItemProps = createSplitProps<ItemProps>()

export const ListVirtualizerItem = (props: ListVirtualizerItemProps) => {
  const [itemProps, localProps] = splitItemProps(props, ['item'])
  const virtualizer = useListVirtualizerContext()
  const mergedProps = mergeProps(() => virtualizer.getItemProps(itemProps.item), localProps)

  return <ark.div {...mergedProps} />
}

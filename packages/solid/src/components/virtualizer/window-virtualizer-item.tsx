import { mergeProps } from '@zag-js/solid'
import type { VirtualItem } from '@zag-js/virtualizer'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useWindowVirtualizerContext } from './use-window-virtualizer-context.ts'

interface ItemProps {
  /**
   * The virtual item to render.
   */
  item: VirtualItem
}

export interface WindowVirtualizerItemBaseProps extends ItemProps, PolymorphicProps<'div'> {}
export interface WindowVirtualizerItemProps extends Assign<HTMLProps<'div'>, WindowVirtualizerItemBaseProps> {}

const splitItemProps = createSplitProps<ItemProps>()

export const WindowVirtualizerItem = (props: WindowVirtualizerItemProps) => {
  const [itemProps, localProps] = splitItemProps(props, ['item'])
  const virtualizer = useWindowVirtualizerContext()
  const mergedProps = mergeProps(() => virtualizer.getItemProps(itemProps.item), localProps)

  return <ark.div {...mergedProps} />
}

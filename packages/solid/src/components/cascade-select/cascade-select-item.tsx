import type { ItemProps, ItemState } from '@zag-js/cascade-select'
import { mergeProps } from '@zag-js/solid'
import { createMemo } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useCascadeSelectContext } from './use-cascade-select-context.ts'
import { CascadeSelectItemProvider } from './use-cascade-select-item-context.ts'
import { CascadeSelectItemPropsProvider } from './use-cascade-select-item-props-context.ts'

export interface CascadeSelectItemState extends ItemState {}

export interface CascadeSelectItemBaseProps extends ItemProps, PolymorphicProps<'div', CascadeSelectItemState> {}
export interface CascadeSelectItemProps extends HTMLProps<'div'>, CascadeSelectItemBaseProps {}

export const CascadeSelectItem = (props: CascadeSelectItemProps) => {
  const [itemProps, localProps] = createSplitProps<ItemProps>()(props, ['item', 'indexPath', 'value'])
  const context = useCascadeSelectContext()
  const mergedProps = mergeProps(() => context().getItemProps(itemProps), localProps)
  const itemState = createMemo(() => context().getItemState(itemProps))

  return (
    <CascadeSelectItemPropsProvider value={itemProps}>
      <CascadeSelectItemProvider value={itemState}>
        <ark.div {...mergedProps} state={itemState()} />
      </CascadeSelectItemProvider>
    </CascadeSelectItemPropsProvider>
  )
}

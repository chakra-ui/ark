import type { ListProps } from '@zag-js/menu'
import { mergeProps } from '@zag-js/solid'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useMenuContentValueContext } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuListBaseProps extends ListProps, PolymorphicProps<'div'> {}
export interface MenuListProps extends HTMLProps<'div'>, MenuListBaseProps {}

const splitListProps = createSplitProps<ListProps>()

export const MenuList = (props: MenuListProps) => {
  const menu = useMenuContext()
  const contentValue = useMenuContentValueContext()
  const [listProps, localProps] = splitListProps(props, ['value'])
  const mergedProps = mergeProps(() => menu().getListProps({ value: listProps.value ?? contentValue?.() }), localProps)

  return <ark.div {...mergedProps} />
}

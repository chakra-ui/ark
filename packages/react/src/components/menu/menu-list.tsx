'use client'

import type { ListProps } from '@zag-js/menu'
import { mergeProps } from '@zag-js/react'
import { forwardRef } from 'react'
import type { Assign } from '../../types.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.ts'
import { useMenuContentValueContext } from './use-menu-content-value-context.ts'
import { useMenuContext } from './use-menu-context.ts'

export interface MenuListBaseProps extends ListProps, PolymorphicProps {}
export interface MenuListProps extends Assign<HTMLProps<'div'>, MenuListBaseProps> {}

const splitListProps = createSplitProps<ListProps>()

export const MenuList = forwardRef<HTMLDivElement, MenuListProps>((props, ref) => {
  const menu = useMenuContext()
  const contentValue = useMenuContentValueContext()
  const [listProps, localProps] = splitListProps(props, ['value'])
  const mergedProps = mergeProps(menu.getListProps({ value: listProps.value ?? contentValue }), localProps)

  return <ark.div {...mergedProps} ref={ref} />
})

MenuList.displayName = 'MenuList'

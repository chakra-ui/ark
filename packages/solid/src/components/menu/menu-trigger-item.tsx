import { mergeProps } from '@zag-js/solid'
import { type HTMLProps, type PolymorphicProps, ark } from '../factory.tsx'
import { useMenuTriggerItemContext } from './use-menu-trigger-item-context.ts'
import { MenuItemPropsProvider } from './use-menu-option-item-props-context.ts'

export interface MenuTriggerItemBaseProps extends PolymorphicProps<'div'> {}
export interface MenuTriggerItemProps extends HTMLProps<'div'>, MenuTriggerItemBaseProps {}

export const MenuTriggerItem = (props: MenuTriggerItemProps) => {
  const getTriggerItemProps = useMenuTriggerItemContext()
  const mergedProps = mergeProps(() => getTriggerItemProps?.(), props)
  return (
    <MenuItemPropsProvider
      value={{
        get value() {
          return mergedProps['data-value'] as string
        },
      }}
    >
      <ark.div {...mergedProps} />
    </MenuItemPropsProvider>
  )
}

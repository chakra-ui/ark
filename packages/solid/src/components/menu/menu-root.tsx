import { mergeProps } from '@zag-js/solid'
import { createUniqueId, onSettled } from 'solid-js'
import type { JSX } from '@solidjs/web'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseMenuProps, useMenu } from './use-menu.ts'
import { MenuProvider, useMenuContext } from './use-menu-context.ts'
import { MenuMachineProvider, useMenuMachineContext } from './use-menu-machine-context.ts'
import { MenuTriggerItemProvider } from './use-menu-trigger-item-context.ts'

export interface MenuRootBaseProps extends UseMenuProps, UsePresenceProps {}
export interface MenuRootProps extends MenuRootBaseProps {
  children?: JSX.Element
}

export const MenuRoot = (props: MenuRootProps) => {
  const [presenceProps, menuProps] = splitPresenceProps(props)
  const [useMenuProps, localProps] = createSplitProps<UseMenuProps>()(menuProps, [
    'anchorPoint',
    'aria-label',
    'autoHighlight',
    'closeOnSelect',
    'collection',
    'defaultHighlightedValue',
    'defaultOpen',
    'defaultTriggerValue',
    'dismissable',
    'finalFocusEl',
    'highlightedValue',
    'id',
    'ids',
    'initialFocusEl',
    'loopFocus',
    'modal',
    'navigate',
    'onHighlightChange',
    'onOpenChange',
    'onSelect',
    'onTriggerValueChange',
    'open',
    'pageSize',
    'persistentElements',
    'popupType',
    'positioning',
    'scrollToIndexFn',
    'triggerValue',
    'typeahead',
  ])

  const parentApi = useMenuContext()
  const parentMachine = useMenuMachineContext()
  const id = createUniqueId()
  const menu = useMenu(() => ({ ...useMenuProps, id: useMenuProps.id ?? id }))
  const presenceApi = usePresence(mergeProps(presenceProps, () => ({ present: menu.api().open })))

  onSettled(() => {
    if (!parentMachine) return
    parentApi?.().setChild(menu.service)
    menu.api().setParent(parentMachine)
  })

  const triggerItemContext = () => parentApi?.().getTriggerItemProps(menu.api())

  return (
    <PopupParentProvider value={useMenuProps.id ?? id}>
      <MenuTriggerItemProvider value={triggerItemContext}>
        <MenuMachineProvider value={menu.service}>
          <MenuProvider value={menu.api}>
            <PresenceProvider value={presenceApi}>{localProps.children}</PresenceProvider>
          </MenuProvider>
        </MenuMachineProvider>
      </MenuTriggerItemProvider>
    </PopupParentProvider>
  )
}

'use client'

import { mergeProps } from '@zag-js/react'
import { type ReactNode, useCallback, useId } from 'react'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { useEffectOnce } from '../../utils/use-effect-once.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.ts'
import { type UseMenuProps, useMenu } from './use-menu.ts'
import { MenuProvider, useMenuContext } from './use-menu-context.ts'
import { MenuMachineProvider, useMenuMachineContext } from './use-menu-machine-context.ts'
import { MenuTriggerItemProvider } from './use-menu-trigger-item-context.ts'

export interface MenuRootBaseProps extends UseMenuProps, UsePresenceProps {}
export interface MenuRootProps extends MenuRootBaseProps {
  children?: ReactNode | undefined
}

const splitRootProps = createSplitProps<UseMenuProps>()

export const MenuRoot = (props: MenuRootProps) => {
  const [presenceProps, menuProps] = splitPresenceProps(props)
  const [useMenuProps, localProps] = splitRootProps(menuProps, [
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
  const id = useId()
  const { api, service } = useMenu({ ...useMenuProps, id: useMenuProps.id ?? id })
  const presence = usePresence(mergeProps({ present: api.open }, presenceProps))

  useEffectOnce(() => {
    if (!parentMachine) return
    if (!parentApi) return

    parentApi.setChild(service)
    api.setParent(parentMachine)
  })

  const triggerItemContext = useCallback(() => parentApi?.getTriggerItemProps(api), [api, parentApi])

  return (
    <PopupParentProvider value={useMenuProps.id ?? id}>
      <MenuTriggerItemProvider value={triggerItemContext}>
        <MenuMachineProvider value={service}>
          <MenuProvider value={api}>
            <PresenceProvider value={presence} {...localProps} />
          </MenuProvider>
        </MenuMachineProvider>
      </MenuTriggerItemProvider>
    </PopupParentProvider>
  )
}

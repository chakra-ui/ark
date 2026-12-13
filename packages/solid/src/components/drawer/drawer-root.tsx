import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import { createUniqueId } from 'solid-js'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { useDrawer, type UseDrawerProps } from './use-drawer.ts'
import { DrawerProvider } from './use-drawer-context.ts'
import { RenderStrategyProvider, splitRenderStrategyProps } from '../../utils/render-strategy.ts'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'

export interface DrawerRootBaseProps extends UseDrawerProps, UsePresenceProps {}
export interface DrawerRootProps extends DrawerRootBaseProps {
  children?: JSX.Element
}

export const DrawerRoot = (props: DrawerRootProps) => {
  const [presenceProps, drawerProps] = splitPresenceProps(props)
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps)
  const [useDrawerProps, localProps] = createSplitProps<UseDrawerProps>()(drawerProps, [
    'closeThreshold',
    'defaultOpen',
    'defaultSnapPoint',
    'defaultTriggerValue',
    'dismissable',
    'finalFocusEl',
    'id',
    'ids',
    'initialFocusEl',
    'modal',
    'onOpenChange',
    'onSnapPointChange',
    'onTriggerValueChange',
    'open',
    'persistentElements',
    'preventDragOnScroll',
    'role',
    'snapPoint',
    'snapPoints',
    'snapToSequentialPoints',
    'stack',
    'swipeDirection',
    'swipeVelocityThreshold',
    'translations',
    'triggerValue',
  ])
  const id = createUniqueId()
  const drawer = useDrawer(() => ({ ...useDrawerProps, id: useDrawerProps.id ?? id }))
  const presence = usePresence(mergeProps(presenceProps, () => ({ present: drawer().open })))

  return (
    <PopupParentProvider value={useDrawerProps.id ?? id}>
      <DrawerProvider value={drawer}>
        <RenderStrategyProvider value={renderStrategyProps}>
          <PresenceProvider value={presence}>{localProps.children}</PresenceProvider>
        </RenderStrategyProvider>
      </DrawerProvider>
    </PopupParentProvider>
  )
}

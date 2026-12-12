import type { Api, Props } from '@zag-js/drawer'

import type { RootElement, StateProperties } from '../../utils/define.js'
import type { CallbackEvents, FunctionProperties } from '../../utils/events.js'
import './stack.js'
import './root.js'
import './parts.js'
import type {
  DrawerTrigger,
  DrawerBackdrop,
  DrawerPositioner,
  DrawerContent,
  DrawerGrabber,
  DrawerGrabberIndicator,
  DrawerSwipeArea,
  DrawerTitle,
  DrawerDescription,
  DrawerCloseTrigger,
} from './parts.js'
import type { DrawerIndent, DrawerIndentBackground, DrawerStackElement } from './stack.js'

export type {
  Api as DrawerApi,
  DismissDetails as DrawerDismissDetails,
  Dismissable as DrawerDismissable,
  DrawerStack,
  DrawerStackApi,
  DrawerStackSnapshot,
  OpenChangeReason as DrawerOpenChangeReason,
  SnapPoint as DrawerSnapPoint,
} from '@zag-js/drawer'
export { isDismissedFromInside } from '@zag-js/drawer'
export type { DrawerStackElement } from './stack.js'

export interface DrawerElement
  extends
    RootElement<Api, Props>,
    FunctionProperties<Props>,
    Pick<
      Props,
      'ids' | 'stack' | 'dismissable' | 'persistentElements' | 'initialFocusEl' | 'finalFocusEl' | 'parentId'
    >,
    StateProperties<Props, 'open' | 'snapPoint'> {}

declare global {
  interface HTMLElementTagNameMap {
    'ark-drawer': DrawerElement
    'ark-drawer-trigger': InstanceType<typeof DrawerTrigger>
    'ark-drawer-backdrop': InstanceType<typeof DrawerBackdrop>
    'ark-drawer-positioner': InstanceType<typeof DrawerPositioner>
    'ark-drawer-content': InstanceType<typeof DrawerContent>
    'ark-drawer-grabber': InstanceType<typeof DrawerGrabber>
    'ark-drawer-grabber-indicator': InstanceType<typeof DrawerGrabberIndicator>
    'ark-drawer-swipe-area': InstanceType<typeof DrawerSwipeArea>
    'ark-drawer-title': InstanceType<typeof DrawerTitle>
    'ark-drawer-description': InstanceType<typeof DrawerDescription>
    'ark-drawer-close-trigger': InstanceType<typeof DrawerCloseTrigger>
    'ark-drawer-stack': DrawerStackElement
    'ark-drawer-indent': InstanceType<typeof DrawerIndent>
    'ark-drawer-indent-background': InstanceType<typeof DrawerIndentBackground>
  }
}

export type DrawerEventMap = CallbackEvents<Props>

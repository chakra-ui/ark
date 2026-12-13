import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import { createUniqueId } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UsePopoverProps, usePopover } from './use-popover.ts'
import { PopoverProvider } from './use-popover-context.ts'

export interface PopoverRootBaseProps extends UsePopoverProps, UsePresenceProps {}
export interface PopoverRootProps extends PopoverRootBaseProps {
  children?: JSX.Element
}

export const PopoverRoot = (props: PopoverRootProps) => {
  const [presenceProps, popoverProps] = splitPresenceProps(props)
  const [usePopoverProps, localProps] = createSplitProps<UsePopoverProps>()(popoverProps, [
    'defaultOpen',
    'defaultTriggerValue',
    'dismissable',
    'finalFocusEl',
    'id',
    'ids',
    'initialFocusEl',
    'modal',
    'onOpenChange',
    'onTriggerValueChange',
    'open',
    'persistentElements',
    'positioning',
    'translations',
    'triggerValue',
  ])
  const id = createUniqueId()
  const api = usePopover(() => ({ ...usePopoverProps, id: usePopoverProps.id ?? id }))
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))

  return (
    <PopupParentProvider value={usePopoverProps.id ?? id}>
      <PopoverProvider value={api}>
        <PresenceProvider value={apiPresence}>{localProps.children}</PresenceProvider>
      </PopoverProvider>
    </PopupParentProvider>
  )
}

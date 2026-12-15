import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import type { UsePopoverReturn } from './use-popover.ts'
import { PopoverProvider } from './use-popover-context.ts'

interface RootProviderProps {
  value: UsePopoverReturn
}

export interface PopoverRootProviderBaseProps extends RootProviderProps, UsePresenceProps {}
export interface PopoverRootProviderProps extends PopoverRootProviderBaseProps {
  children?: JSX.Element
}

export const PopoverRootProvider = (props: PopoverRootProviderProps) => {
  const [presenceProps, popoverProps] = splitPresenceProps(props)
  const presence = usePresence(mergeProps(presenceProps, () => ({ present: popoverProps.value().open })))

  return (
    <PopupParentProvider value={popoverProps.value().id}>
      <PopoverProvider value={popoverProps.value}>
        <PresenceProvider value={presence}>{popoverProps.children}</PresenceProvider>
      </PopoverProvider>
    </PopupParentProvider>
  )
}

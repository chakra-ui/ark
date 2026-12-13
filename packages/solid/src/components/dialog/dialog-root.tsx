import { mergeProps } from '@zag-js/solid'
import type { JSX } from '@solidjs/web'
import { createUniqueId } from 'solid-js'
import { createSplitProps } from '../../utils/create-split-props.ts'
import { PopupParentProvider } from '../../utils/popup-parent.ts'
import { RenderStrategyProvider, splitRenderStrategyProps } from '../../utils/render-strategy.ts'
import { PresenceProvider, type UsePresenceProps, splitPresenceProps, usePresence } from '../presence/index.tsx'
import { type UseDialogProps, useDialog } from './use-dialog.ts'
import { DialogProvider } from './use-dialog-context.ts'

export interface DialogRootBaseProps extends UseDialogProps, UsePresenceProps {}
export interface DialogRootProps extends DialogRootBaseProps {
  children?: JSX.Element
}

export const DialogRoot = (props: DialogRootProps) => {
  const [presenceProps, dialogProps] = splitPresenceProps(props)
  const [renderStrategyProps] = splitRenderStrategyProps(presenceProps)
  const [useDialogProps, localProps] = createSplitProps<UseDialogProps>()(dialogProps, [
    'aria-label',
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
    'role',
    'triggerValue',
  ])

  const id = createUniqueId()
  const api = useDialog(() => ({ ...useDialogProps, id: useDialogProps.id ?? id }))
  const apiPresence = usePresence(mergeProps(presenceProps, () => ({ present: api().open })))

  return (
    <PopupParentProvider value={useDialogProps.id ?? id}>
      <DialogProvider value={api}>
        <RenderStrategyProvider value={renderStrategyProps}>
          <PresenceProvider value={apiPresence}>{localProps.children}</PresenceProvider>
        </RenderStrategyProvider>
      </DialogProvider>
    </PopupParentProvider>
  )
}

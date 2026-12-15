import { Portal } from '@solidjs/web'
import { Dialog } from '../index.tsx'
import { Popover, usePopover } from '../../popover/index.tsx'

interface Props {
  popoverOpen: () => boolean
  onDialogOpenChange?: (details: Dialog.OpenChangeDetails) => void
}

export const ComponentUnderTest = (props: Props) => (
  <Popover.Root open={props.popoverOpen()}>
    <Popover.Trigger>Open popover</Popover.Trigger>
    <Popover.Positioner>
      <Popover.Content>
        <Dialog.Root defaultOpen onOpenChange={props.onDialogOpenChange}>
          <Portal>
            <Dialog.Positioner>
              <Dialog.Content>
                <Dialog.Title>Nested dialog</Dialog.Title>
              </Dialog.Content>
            </Dialog.Positioner>
          </Portal>
        </Dialog.Root>
      </Popover.Content>
    </Popover.Positioner>
  </Popover.Root>
)

export const WithRootProvider = (props: Props) => {
  const popover = usePopover(() => ({ open: props.popoverOpen() }))
  return (
    <Popover.RootProvider value={popover}>
      <Popover.Trigger>Open popover</Popover.Trigger>
      <Popover.Positioner>
        <Popover.Content>
          <Dialog.Root defaultOpen onOpenChange={props.onDialogOpenChange}>
            <Portal>
              <Dialog.Positioner>
                <Dialog.Content>
                  <Dialog.Title>Nested dialog</Dialog.Title>
                </Dialog.Content>
              </Dialog.Positioner>
            </Portal>
          </Dialog.Root>
        </Popover.Content>
      </Popover.Positioner>
    </Popover.RootProvider>
  )
}

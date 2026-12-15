<script lang="ts">
  import { Portal } from '../../portal/index.ts'
  import { Popover, usePopover } from '../../popover/index.ts'
  import { Dialog } from '../index.ts'

  let {
    popoverOpen,
    onDialogOpenChange,
  }: { popoverOpen: boolean; onDialogOpenChange?: (details: Dialog.OpenChangeDetails) => void } = $props()

  const id = $props.id()
  const popover = usePopover(() => ({ id, open: popoverOpen }))
</script>

<Popover.RootProvider value={popover}>
  <Popover.Trigger>Open popover</Popover.Trigger>
  <Popover.Positioner>
    <Popover.Content>
      <Dialog.Root defaultOpen onOpenChange={onDialogOpenChange}>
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

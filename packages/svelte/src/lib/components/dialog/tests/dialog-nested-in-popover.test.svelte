<script lang="ts">
  import { Portal } from '../../portal/index.ts'
  import { Popover } from '../../popover/index.ts'
  import { Dialog } from '../index.ts'

  let {
    popoverOpen,
    onDialogOpenChange,
  }: { popoverOpen: boolean; onDialogOpenChange?: (details: Dialog.OpenChangeDetails) => void } = $props()
</script>

<Popover.Root open={popoverOpen}>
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
</Popover.Root>

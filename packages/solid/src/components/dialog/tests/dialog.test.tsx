import { render, screen, waitFor } from '@solidjs/testing-library'
import { DialogModel } from '@zag-js/testing/vitest'
import { createSignal } from 'solid-js'
import { Dialog } from '../index.tsx'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as NestedInPopover, WithRootProvider } from './nested-in-popover.tsx'

describe('Dialog', () => {
  it('should show dialog content when opened', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await dialog.dontSeeContent()
  })

  it('should close on Escape and return focus to the trigger', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const dialog = new DialogModel({ element: container, interactionType: 'keyboard' })

    await dialog.clickTrigger()
    await dialog.seeContent()
    await dialog.seeFocusInside()

    await dialog.pressKey('Escape')
    await dialog.dontSeeContent()
    await dialog.seeTriggerIsFocused()
  })

  it('should invoke onClose if dialog is closed', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest open onOpenChange={onOpenChange} />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickCloseTrigger()
    expect(onOpenChange).toHaveBeenCalledTimes(1)
  })

  it('should be able to lazy mount', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount />)
    const dialog = new DialogModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await dialog.clickTrigger()
    await dialog.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await dialog.clickCloseTrigger()
    await dialog.dontSeeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount unmountOnExit />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should not have aria-controls if lazy mounted', async () => {
    render(() => <ComponentUnderTest lazyMount />)
    expect(screen.getByRole('button', { name: 'Open Dialog' })).not.toHaveAttribute('aria-controls')
  })

  it('should close with its parent popover when opened without a trigger', async () => {
    const onDialogOpenChange = vi.fn()
    const [popoverOpen, setPopoverOpen] = createSignal(true)
    render(() => <NestedInPopover popoverOpen={popoverOpen} onDialogOpenChange={onDialogOpenChange} />)
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    setPopoverOpen(false)

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should close with a parent popover rendered by RootProvider', async () => {
    const onDialogOpenChange = vi.fn()
    const [popoverOpen, setPopoverOpen] = createSignal(true)
    render(() => <WithRootProvider popoverOpen={popoverOpen} onDialogOpenChange={onDialogOpenChange} />)
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    setPopoverOpen(false)

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should keep a generated id when id is passed as undefined', async () => {
    render(() => (
      <Dialog.Root defaultOpen id={undefined}>
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>Title</Dialog.Title>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>
    ))
    expect((await screen.findByRole('dialog')).id).not.toContain('undefined')
  })
})

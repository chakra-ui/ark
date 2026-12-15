import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { createSignal } from 'solid-js'
import { Dialog } from '../index.tsx'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as NestedInPopover, WithRootProvider } from './nested-in-popover.tsx'

describe('Dialog', () => {
  it('should show dialog content when opened', async () => {
    render(() => <ComponentUnderTest />)

    await user.click(screen.getByText('Open Dialog'))
    expect(await screen.findByText('Dialog Title')).toBeVisible()

    await user.click(screen.getByText('Close'))
    await waitFor(() => expect(screen.queryByText('Dialog Title')).not.toBeVisible())
  })

  it('should invoke onClose if dialog is closed', async () => {
    const onOpenChange = vi.fn()
    render(() => <ComponentUnderTest open onOpenChange={onOpenChange} />)
    await user.click(screen.getByText('Close'))

    expect(onOpenChange).toHaveBeenCalledTimes(1)
  })

  it('should be able to lazy mount', async () => {
    render(() => <ComponentUnderTest lazyMount />)

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open Dialog' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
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

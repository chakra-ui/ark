import { act, render, screen, waitFor } from '@testing-library/react'
import { DialogModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { Dialog } from '../index.ts'
import { ComponentUnderTest } from './basic.tsx'
import { ComponentUnderTest as NestedInPopover, WithRootProvider } from './nested-in-popover.tsx'

describe('Dialog', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show dialog content when opened', async () => {
    const { container } = render(<ComponentUnderTest />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await dialog.dontSeeContent()
  })

  it('should close on Escape and return focus to the trigger', async () => {
    const { container } = render(<ComponentUnderTest />)
    const dialog = new DialogModel({ element: container, interactionType: 'keyboard' })

    await dialog.clickTrigger()
    await dialog.seeContent()
    await dialog.seeFocusInside()

    await dialog.pressKey('Escape')
    await dialog.dontSeeContent()
    await dialog.seeTriggerIsFocused()
  })

  it('should invoke onOpenChange if dialog is closed', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(<ComponentUnderTest open onOpenChange={onOpenChange} />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickCloseTrigger()
    expect(onOpenChange).toHaveBeenCalledTimes(1)
  })

  it('should be able to lazy mount', async () => {
    const { container } = render(<ComponentUnderTest lazyMount />)
    const dialog = new DialogModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await dialog.clickTrigger()
    await dialog.seeContent()
    expect(screen.getByTestId('positioner')).toBeVisible()

    await dialog.clickCloseTrigger()
    await dialog.dontSeeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should not have aria-controls if lazy mounted', async () => {
    render(<ComponentUnderTest lazyMount />)

    expect(screen.getByRole('button', { name: 'Open Dialog' })).not.toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(<ComponentUnderTest lazyMount unmountOnExit />)
    const dialog = new DialogModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await dialog.clickTrigger()
    await dialog.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await dialog.clickCloseTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should be fully controlled (true)', async () => {
    const { container } = render(<ComponentUnderTest open={true} />)
    const dialog = new DialogModel({ element: container })
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await dialog.seeContent()
  })

  it('should be fully controlled (false)', async () => {
    const { container } = render(<ComponentUnderTest open={false} />)
    const dialog = new DialogModel({ element: container })

    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()

    await dialog.clickTrigger()
    await dialog.dontSeeContent()
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
  })

  it('applies hidden attribute when hideMode is display-none', async () => {
    const { container } = render(<ComponentUnderTest hideMode="display-none" />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await waitFor(() => expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('hidden'))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('keeps content mounted without hidden attribute when hideMode is activity', async () => {
    const { container } = render(<ComponentUnderTest hideMode="activity" />)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeInTheDocument())
    await waitFor(() => expect(screen.getByRole('dialog', { hidden: true })).not.toHaveAttribute('hidden'))
  })

  it('should close with its parent popover when opened without a trigger', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(<NestedInPopover popoverOpen onDialogOpenChange={onDialogOpenChange} />)
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    rerender(<NestedInPopover popoverOpen={false} onDialogOpenChange={onDialogOpenChange} />)

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should close with a parent popover rendered by RootProvider', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(<WithRootProvider popoverOpen onDialogOpenChange={onDialogOpenChange} />)
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    rerender(<WithRootProvider popoverOpen={false} onDialogOpenChange={onDialogOpenChange} />)

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should keep a generated id when id is passed as undefined', async () => {
    render(
      <Dialog.Root defaultOpen id={undefined}>
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Title>Title</Dialog.Title>
          </Dialog.Content>
        </Dialog.Positioner>
      </Dialog.Root>,
    )
    expect((await screen.findByRole('dialog')).id).not.toContain('undefined')
  })
})

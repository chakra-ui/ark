import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { DialogModel } from '@zag-js/testing/vitest'
import RootProviderWithComputedProps from './dialog-root-provider-computed-props.test.vue'
import ComponentUnderTest from './dialog.test.vue'
import NestedInPopover from './dialog-nested-in-popover.test.vue'
import NestedInPopoverProvider from './dialog-nested-in-popover-provider.test.vue'

describe('Dialog', () => {
  it('should show dialog content when opened', async () => {
    const { container } = render(ComponentUnderTest)
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await dialog.dontSeeContent()
  })

  it('should close on Escape and return focus to the trigger', async () => {
    const { container } = render(ComponentUnderTest)
    const dialog = new DialogModel({ element: container, interactionType: 'keyboard' })

    await dialog.clickTrigger()
    await dialog.seeContent()
    await dialog.seeFocusInside()

    await dialog.pressKey('Escape')
    await dialog.dontSeeContent()
    await dialog.seeTriggerIsFocused()
  })

  it('should not have aria-controls if lazy mounted', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const dialog = new DialogModel({ element: container })
    const trigger = screen.getByText('Open Dialog')

    expect(trigger).not.toHaveAttribute('aria-controls')

    await dialog.clickTrigger()
    await dialog.seeContent()
    expect(trigger).toHaveAttribute('aria-controls')
  })

  it('should emit exitComplete when close animation completes', async () => {
    const onExitComplete = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onExitComplete } })
    const dialog = new DialogModel({ element: container })

    await dialog.clickTrigger()
    await dialog.seeContent()

    await dialog.clickCloseTrigger()
    await waitFor(() => expect(onExitComplete).toHaveBeenCalled())
  })

  it('should apply computed props when using root provider with useDialog', async () => {
    render(RootProviderWithComputedProps)

    await user.click(screen.getByText('Open Dialog'))

    const dialog = await screen.findByRole('dialog')
    expect(dialog.id).toContain('test-id')
  })

  it('should close with its parent popover when opened without a trigger', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(NestedInPopover, { props: { popoverOpen: true, onDialogOpenChange } })
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    await rerender({ popoverOpen: false, onDialogOpenChange })

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })

  it('should close with a parent popover rendered by RootProvider', async () => {
    const onDialogOpenChange = vi.fn()
    const { rerender } = render(NestedInPopoverProvider, { props: { popoverOpen: true, onDialogOpenChange } })
    expect(await screen.findByRole('dialog', { name: 'Nested dialog' })).toBeVisible()

    await rerender({ popoverOpen: false, onDialogOpenChange })

    await waitFor(() =>
      expect(onDialogOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })
})

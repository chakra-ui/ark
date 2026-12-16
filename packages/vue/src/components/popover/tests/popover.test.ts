import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { PopoverModel } from '@zag-js/testing/vitest'
import ControlledComponentUnderTest from './controlled-popover.test.vue'
import NestedComponentUnderTest from './popover-nested.test.vue'
import ComponentUnderTest from './popover.test.vue'

describe('Popover', () => {
  it('should open and close the popover', async () => {
    const { container } = render(ComponentUnderTest)
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger()
    await popover.seeContent()

    await popover.clickCloseTrigger()
    await popover.dontSeeContent()
  })

  it('should hide the popover when escape is pressed', async () => {
    const { container } = render(ComponentUnderTest)
    const popover = new PopoverModel({ element: container, interactionType: 'keyboard' })

    await popover.clickTrigger()
    await popover.seeContent()

    await popover.pressKey('Escape')
    await popover.dontSeeContent()
    await popover.seeTriggerIsFocused()
  })

  it('should focus the first focusable element', async () => {
    const { container } = render(ComponentUnderTest)
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger()
    await popover.seeContent()
    await popover.seeFocusInside()
    await waitFor(() => expect(screen.getByRole('button', { name: 'close' })).toHaveFocus())
  })

  it('should allow controlled usage', async () => {
    const { container } = render(ControlledComponentUnderTest)
    const popover = new PopoverModel({ element: container })

    await popover.dontSeeContent()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    await popover.seeContent()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    await popover.dontSeeContent()
  })

  it('should be able to lazy mount', async () => {
    const { container } = render(ComponentUnderTest, {
      props: {
        lazyMount: true,
      },
    })
    const popover = new PopoverModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await popover.clickTrigger()
    await popover.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await popover.clickCloseTrigger()
    await popover.dontSeeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should not have aria-controls if lazy mounted', async () => {
    render(ComponentUnderTest, {
      props: {
        lazyMount: true,
      },
    })

    expect(screen.getByRole('button', { name: 'click me' })).not.toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(ComponentUnderTest, {
      props: {
        lazyMount: true,
        unmountOnExit: true,
      },
    })
    const popover = new PopoverModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await popover.clickTrigger()
    await popover.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await popover.clickCloseTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should close with the parent-close reason when the parent layer closes', async () => {
    const onOpenChange = vi.fn()
    const { container, rerender } = render(NestedComponentUnderTest, { props: { dialogOpen: true, onOpenChange } })
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger()
    await popover.seeContent()

    await rerender({ dialogOpen: false })
    await waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })
})

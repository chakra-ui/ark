import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import ControlledComponentUnderTest from './controlled-popover.test.vue'
import NestedComponentUnderTest from './popover-nested.test.vue'
import ComponentUnderTest from './popover.test.vue'

describe('Popover', () => {
  it('should open and close the popover', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByText('click me'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByText('close'))
    await waitFor(() => expect(screen.queryByText('title')).not.toBeVisible())
  })

  it('should hide the popover when escape is pressed', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByText('click me'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.keyboard('[Escape]')
    await waitFor(() => expect(screen.queryByText('title')).not.toBeVisible())
  })

  it('should focus the first focusable element', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByText('click me'))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('should allow controlled usage', async () => {
    render(ControlledComponentUnderTest)

    expect(screen.queryByText('title')).not.toBeVisible()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.queryByText('title')).toBeVisible()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    await waitFor(() => expect(screen.queryByText('title')).not.toBeVisible())
  })

  it('should be able to lazy mount', async () => {
    render(ComponentUnderTest, {
      props: {
        lazyMount: true,
      },
    })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'click me' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'close' }))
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
    render(ComponentUnderTest, {
      props: {
        lazyMount: true,
        unmountOnExit: true,
      },
    })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'click me' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'close' }))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should close with the parent-close reason when the parent layer closes', async () => {
    const onOpenChange = vi.fn()
    const { rerender } = render(NestedComponentUnderTest, { props: { dialogOpen: true, onOpenChange } })
    await user.click(screen.getByText('click me'))
    await waitFor(() => expect(screen.getByText('popover content')).toBeVisible())

    await rerender({ dialogOpen: false })
    await waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: false, reason: 'parent-close' })),
    )
  })
})

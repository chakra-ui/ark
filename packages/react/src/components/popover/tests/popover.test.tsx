import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { PopoverModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'
import { ControlledComponentUnderTest } from './controlled.tsx'

describe('Popover', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should open and close the popover', async () => {
    const { container } = render(<ComponentUnderTest />)
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger()
    await popover.seeContent()

    await popover.clickCloseTrigger()
    await popover.dontSeeContent()
  })

  it('should hide the popover when escape is pressed', async () => {
    const { container } = render(<ComponentUnderTest />)
    const popover = new PopoverModel({ element: container, interactionType: 'keyboard' })

    await popover.clickTrigger()
    await popover.seeContent()

    await popover.pressKey('Escape')
    await popover.dontSeeContent()
    await popover.seeTriggerIsFocused()
  })

  it('should focus the first focusable element', async () => {
    const { container } = render(<ComponentUnderTest />)
    const popover = new PopoverModel({ element: container })

    await popover.clickTrigger()
    await popover.seeContent()
    await popover.seeFocusInside()
    await waitFor(() => expect(screen.getByRole('button', { name: 'close' })).toHaveFocus())
  })

  it('should allow controlled usage', async () => {
    const { container } = render(<ControlledComponentUnderTest />)
    const popover = new PopoverModel({ element: container })
    await popover.dontSeeContent()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    await popover.seeContent()

    await user.click(screen.getByRole('button', { name: /toggle/i }))
    await popover.dontSeeContent()
  })

  it('should be able to lazy mount', async () => {
    const { container } = render(<ComponentUnderTest lazyMount />)
    const popover = new PopoverModel({ element: container })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await popover.clickTrigger()
    await popover.seeContent()
    expect(screen.getByTestId('positioner')).toBeVisible()

    await popover.clickCloseTrigger()
    await popover.dontSeeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should not have aria-controls if lazy mounted', async () => {
    render(<ComponentUnderTest lazyMount />)
    expect(screen.getByRole('button', { name: 'click me' })).not.toHaveAttribute('aria-controls')
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(<ComponentUnderTest lazyMount unmountOnExit />)
    const popover = new PopoverModel({ element: container })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await popover.clickTrigger()
    await popover.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await popover.clickCloseTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should open by default', async () => {
    const { container } = render(<ComponentUnderTest defaultOpen />)
    await new PopoverModel({ element: container }).seeContent()
  })
})

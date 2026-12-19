import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { TooltipModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest } from './basic.tsx'
import { AnimatedTriggers } from '../examples/animated-triggers.tsx'

describe('Tooltip', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(() => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show the tooltip on pointerover and close on pointer leave', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    await user.unhover(screen.getByText('hover me'))
    await tooltip.dontSeeContent()
  })

  it('should show on focus and hide on blur', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tooltip = new TooltipModel({ element: container })

    await user.tab()
    await tooltip.seeContent()
    await tooltip.seeTriggerIsDescribed()

    await tooltip.blurTrigger()
    await tooltip.dontSeeContent()
  })

  it('should show on pointerover if isDisabled has a falsy value', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger()
    await tooltip.seeContent()
    expect(screen.getByText('hover me')).toBeVisible()
  })

  it('should hide the tooltip when escape is pressed', async () => {
    const { container } = render(<ComponentUnderTest />)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    await tooltip.pressKey('Escape')
    await tooltip.dontSeeContent()
  })

  it('should hide the tooltip when the trigger is clicked', async () => {
    const pointer = user.setup()
    const { container } = render(<ComponentUnderTest />)
    const tooltip = new TooltipModel({ element: container })

    await pointer.hover(screen.getByText('hover me'))
    await tooltip.seeContent()

    await pointer.click(screen.getByText('hover me'))
    await tooltip.dontSeeContent()
  })

  it('should not hide the tooltip when the trigger is clicked if closeOnClick is set to false', async () => {
    const pointer = user.setup()
    const { container } = render(<ComponentUnderTest closeOnClick={false} />)
    const tooltip = new TooltipModel({ element: container })

    await pointer.hover(screen.getByText('hover me'))
    await tooltip.seeContent()

    await pointer.click(screen.getByText('hover me'))
    await tooltip.seeContent()
  })

  it('should have pointer-events none style if interactive is set to false', async () => {
    const { container } = render(<ComponentUnderTest interactive={false} />)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    expect(screen.getByText('content')).toHaveStyle({ 'pointer-events': 'none' })
  })

  it('should lazy render the tooltip', async () => {
    const { container } = render(<ComponentUnderTest lazyMount />)
    const tooltip = new TooltipModel({ element: container })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    await tooltip.pressKey('Escape')
    await tooltip.dontSeeContent()
    expect(screen.getByRole('tooltip', { hidden: true })).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    const { container } = render(<ComponentUnderTest lazyMount unmountOnExit />)
    const tooltip = new TooltipModel({ element: container })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    await tooltip.pressKey('Escape')
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument())
  })

  it('should show the content of the active trigger inside the viewport', async () => {
    render(<AnimatedTriggers />)

    await user.tab()
    await waitFor(() => expect(screen.getByText('Bold')).toBeVisible())
    expect(screen.getByText('Bold').parentElement).toHaveAttribute('data-tooltip-viewport')
    expect(screen.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-describedby')

    await user.tab()
    await waitFor(() => expect(screen.getByText('Italic text')).toBeVisible())
    await waitFor(() => expect(screen.getByText('Bold')).not.toBeVisible())
  })
})

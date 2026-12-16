import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { TooltipModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import Basic from './examples/basic.svelte'
import ComponentUnderTest from './examples/controlled.svelte'

describe('Tooltip', () => {
  it('should open when the controlled open prop is set', async () => {
    const { container } = render(ComponentUnderTest)
    const tooltip = new TooltipModel({ element: container })
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Toggle' }))

    await tooltip.seeContent()
  })

  it('should close when the controlled open prop is unset', async () => {
    const { container } = render(ComponentUnderTest)
    const tooltip = new TooltipModel({ element: container })
    const toggle = screen.getByRole('button', { name: 'Toggle' })

    await user.click(toggle)
    await tooltip.seeContent()

    await user.click(toggle)
    await tooltip.dontSeeContent()
    await waitFor(() => expect(screen.queryByRole('tooltip')).not.toBeInTheDocument())
  })

  it('should hide the tooltip when escape is pressed', async () => {
    const { container } = render(Basic)
    const tooltip = new TooltipModel({ element: container })

    await tooltip.hoverTrigger()
    await tooltip.seeContent()

    await tooltip.pressKey('Escape')
    await tooltip.dontSeeContent()
  })
})

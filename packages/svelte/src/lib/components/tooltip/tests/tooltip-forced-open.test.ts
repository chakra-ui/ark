import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { TooltipModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './tooltip-forced-open.test.svelte'

describe('Tooltip / function binding', () => {
  it('stays open while the getter returns true, even after a close request', async () => {
    const { container } = render(ComponentUnderTest)
    const tooltip = new TooltipModel({ element: container })
    await tooltip.seeContent()

    await tooltip.hoverTrigger()
    await user.unhover(screen.getByText('Hover me'))
    await tooltip.hoverTrigger()
    await waitFor(() => expect(screen.getByTestId('requested')).toHaveTextContent('true'))
    await user.unhover(screen.getByText('Hover me'))
    await waitFor(() => expect(screen.getByTestId('requested')).toHaveTextContent('false'))
    await waitFor(() =>
      expect(screen.getByText('Tooltip text').closest('[data-state]')).toHaveAttribute('data-state', 'open'),
    )
    await tooltip.seeContent()
  })
})

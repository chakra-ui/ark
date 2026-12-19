import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { AnimatedTriggers } from '../examples/animated-triggers.tsx'

describe('Popover.Viewport', () => {
  it('should show the content of the active trigger inside the viewport', async () => {
    render(() => <AnimatedTriggers />)

    await user.click(screen.getByRole('button', { name: 'Share' }))
    const share = screen.getByText('Share this item with others via link or email.')
    await waitFor(() => expect(share).toBeVisible())
    expect(share.closest('[data-popover-viewport]')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Export' }))
    await waitFor(() => expect(screen.getByText('Export as PDF, CSV or JSON.')).toBeVisible())
    await waitFor(() => expect(share).not.toBeVisible())
  })
})

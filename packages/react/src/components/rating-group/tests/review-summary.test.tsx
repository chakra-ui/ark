import { render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import { ReviewSummary } from '../examples/review-summary.tsx'

describe('RatingGroup / ReviewSummary', () => {
  it('should show the average and ignore clicks', async () => {
    render(<ReviewSummary />)
    const group = screen.getByRole('radiogroup', { name: 'Customer rating' })
    expect(group).toHaveAttribute('aria-readonly', 'true')
    expect(screen.getByRole('radio', { name: '4.5 stars' })).toBeChecked()

    await user.pointer({ keys: '[MouseLeft]', target: screen.getByRole('radio', { name: '1 stars' }) })
    expect(screen.getByRole('radio', { name: '4.5 stars' })).toBeChecked()
  })
})

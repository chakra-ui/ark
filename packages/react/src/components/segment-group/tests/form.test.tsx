import { render, screen } from '@testing-library/react'
import user from '@testing-library/user-event'
import { Form } from '../examples/form.tsx'

describe('SegmentGroup / Form', () => {
  it('should update the price and submit the billing period', async () => {
    render(<Form />)
    expect(screen.getByText('$12')).toBeInTheDocument()

    await user.click(screen.getByText('Yearly'))
    expect(screen.getByText('$115')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Upgrade to Pro' }))
    expect(screen.getByText('{"billing":"yearly"}')).toBeInTheDocument()
  })
})

import { render, screen } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './date-picker-value-text.test.svelte'

describe('DatePicker / ValueText snippet', () => {
  it('should render typed render props and support removing a selected value', async () => {
    render(ComponentUnderTest)
    expect(screen.getByTestId('value-0')).toHaveTextContent('01/15/2024')

    await user.click(screen.getByRole('button', { name: 'Remove 01/15/2024' }))
    expect(screen.queryByTestId('value-0')).not.toBeInTheDocument()
    expect(screen.getByText('Select date')).toBeInTheDocument()
  })
})

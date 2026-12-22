import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { Form } from '../examples/form.tsx'
import { UnavailableDates } from '../examples/unavailable-dates.tsx'

describe('DateInput / UnavailableDates', () => {
  it('should flag weekends and holidays as invalid', async () => {
    render(<UnavailableDates />)
    expect(screen.getByText('Weekdays only, excluding public holidays.')).toBeInTheDocument()

    const [, day] = screen.getAllByRole('spinbutton')
    day.focus()
    await user.keyboard('{ArrowUp}')

    await waitFor(() =>
      expect(screen.getByText('We don’t deliver on weekends or public holidays.')).toBeInTheDocument(),
    )

    await user.keyboard('{ArrowUp}{ArrowUp}{ArrowUp}{ArrowUp}')
    await waitFor(() => expect(screen.getByText('Weekdays only, excluding public holidays.')).toBeInTheDocument())
  })
})

describe('DateInput / Form', () => {
  const hidden = (name: string) => document.querySelector<HTMLInputElement>(`input[name="${name}"]`)!

  it('should submit both dates by name and clear them on reset', async () => {
    render(<Form />)

    for (const segment of screen.getAllByRole('spinbutton')) {
      segment.focus()
      await user.keyboard('{ArrowUp}')
    }
    await waitFor(() => expect(hidden('passportExpiry').value).not.toBe(''))
    const values = { birthDate: hidden('birthDate').value, passportExpiry: hidden('passportExpiry').value }
    expect(values.birthDate).not.toBe('')

    await user.click(screen.getByRole('button', { name: 'Save traveler' }))
    expect(screen.getByText(JSON.stringify(values))).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() => expect(hidden('birthDate')).toHaveValue(''))
    expect(screen.queryByText(/birthDate/)).not.toBeInTheDocument()
  })
})

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { ComponentUnderTest, RatingGroupWithField } from './basic.tsx'

describe('Rating Group', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should apply default value', async () => {
    render(<ComponentUnderTest defaultValue={2} count={5} />)

    const input = await screen.findByRole('textbox', { hidden: true })

    expect(input).toHaveValue('2')
  })

  it('should apply value', async () => {
    render(<ComponentUnderTest value={1} defaultValue={2} count={5} />)

    const input = await screen.findByRole('textbox', { hidden: true })

    expect(input).toHaveValue('1')
  })

  it('should trigger onValueChange on click', async () => {
    const onValueChange = vi.fn()
    render(<ComponentUnderTest value={1} onValueChange={onValueChange} count={5} />)

    const maxStarRadio = screen.getByRole('radio', { name: '5 stars' })
    fireEvent.click(maxStarRadio)

    await waitFor(() => expect(onValueChange).toHaveBeenNthCalledWith(1, { value: 5, reason: 'item-click' }))
  })

  it('should update rating on click', async () => {
    render(<ComponentUnderTest defaultValue={0} count={5} />)

    const input = screen.getByRole('textbox', { hidden: true })
    const maxStarRadio = screen.getByRole('radio', { name: '5 stars' })
    fireEvent.click(maxStarRadio)

    await waitFor(() => expect(input).toHaveValue('5'))
  })
})

describe('Rating Group / Field', () => {
  it('should set rating group as required', async () => {
    render(<RatingGroupWithField required />)
    expect(await screen.findByRole('textbox', { hidden: true })).toBeRequired()
  })

  it('should set rating group as disabled', async () => {
    render(<RatingGroupWithField disabled />)
    expect(await screen.findByRole('textbox', { hidden: true })).toBeDisabled()
  })

  it('should set rating group as readonly', async () => {
    render(<RatingGroupWithField readOnly />)
    expect(await screen.findByRole('textbox', { hidden: true })).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(<RatingGroupWithField />)
    expect(await screen.findByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(<RatingGroupWithField invalid />)
    expect(await screen.findByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on rating group when label is clicked', async () => {
    render(<RatingGroupWithField />)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('radio', { name: /3 stars/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(<RatingGroupWithField />)
    await screen.findByRole('textbox', { hidden: true })
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should describe the group and its items with the helper and error text', async () => {
    render(<RatingGroupWithField invalid />)
    await waitFor(() =>
      expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription('Additional Info Error Info'),
    )
    for (const radio of screen.getAllByRole('radio')) {
      await waitFor(() => expect(radio).toHaveAccessibleDescription('Additional Info Error Info'))
    }
  })
})

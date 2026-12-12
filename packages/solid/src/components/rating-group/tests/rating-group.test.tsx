import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { ComponentUnderTest, RatingGroupWithField } from './basic.tsx'

describe('Rating Group', () => {
  it('should apply default value', async () => {
    render(() => <ComponentUnderTest defaultValue={2} count={5} />)

    const input = screen.getByRole('textbox', { hidden: true })

    expect(input).toHaveValue('2')
  })

  it('should trigger onValueChange on click', async () => {
    const onValueChange = vi.fn()
    render(() => <ComponentUnderTest defaultValue={1} onValueChange={onValueChange} count={5} />)

    const maxStarRadio = screen.getByRole('radio', { name: '5 stars' })
    fireEvent.click(maxStarRadio)

    await waitFor(() => expect(onValueChange).toHaveBeenNthCalledWith(1, { value: 5, reason: 'item-click' }))
  })

  it('should update rating on click', async () => {
    render(() => <ComponentUnderTest defaultValue={0} count={5} />)

    const input = screen.getByRole('textbox', { hidden: true })
    const maxStarRadio = screen.getByRole('radio', { name: '5 stars' })
    fireEvent.click(maxStarRadio)

    await waitFor(() => expect(input).toHaveValue('5'))
  })
})

describe('Rating Group / Field', () => {
  it('should describe the radiogroup and its radios with the helper and error text', async () => {
    render(() => <RatingGroupWithField invalid />)
    await waitFor(() =>
      expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription('Additional Info Error Info'),
    )
    for (const radio of screen.getAllByRole('radio')) {
      await waitFor(() => expect(radio).toHaveAccessibleDescription('Additional Info Error Info'))
    }
  })

  it('should set rating group as required', async () => {
    render(() => <RatingGroupWithField required />)
    expect(screen.getByRole('textbox', { hidden: true })).toBeRequired()
  })

  it('should set rating group as disabled', async () => {
    render(() => <RatingGroupWithField disabled />)
    expect(screen.getByRole('textbox', { hidden: true })).toBeDisabled()
  })

  it('should set rating group as readonly', async () => {
    render(() => <RatingGroupWithField readOnly />)
    expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(() => <RatingGroupWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(() => <RatingGroupWithField invalid />)
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on rating group when label is clicked', async () => {
    render(() => <RatingGroupWithField />)
    await user.click(screen.getByText(/label/i))
    await waitFor(() => expect(screen.getByRole('radio', { name: /3 stars/i })).toHaveFocus())
  })

  it('should not display error text when no error is present', async () => {
    render(() => <RatingGroupWithField />)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

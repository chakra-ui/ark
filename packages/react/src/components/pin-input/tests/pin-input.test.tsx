import { act, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { PinInputModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ComponentUnderTest, PinInputWithField } from './basic.tsx'

describe('PinInput', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should have the proper aria labels', async () => {
    render(<ComponentUnderTest />)

    const [input1, input2, input3] = screen.queryAllByRole('textbox')

    await screen.findByLabelText('pin code 1 of 3')

    expect(input1).toHaveAttribute('aria-label', 'pin code 1 of 3')
    expect(input2).toHaveAttribute('aria-label', 'pin code 2 of 3')
    expect(input3).toHaveAttribute('aria-label', 'pin code 3 of 3')
  })

  it('should autofocus the first input', async () => {
    const { container } = render(<ComponentUnderTest autoFocus />)

    await new PinInputModel({ element: container }).seeInputIsFocused(0)
  })

  it('should move focus to the next item when enter a value', async () => {
    const { container } = render(<ComponentUnderTest />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.seeInputIsFocused(1)

    await pinInput.type('2')
    await pinInput.seeInputIsFocused(2)
    await pinInput.seeValue(['1', '2', ''])
  })

  it('should clear the previous input when pressing backspace', async () => {
    const { container } = render(<ComponentUnderTest />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.type('2')
    await pinInput.seeInputIsFocused(2)

    await pinInput.pressKey('Backspace')

    await pinInput.seeInputIsFocused(1)
    await pinInput.seeInputValue(1, '')
  })

  it('should fill every input when a code is pasted', async () => {
    const { container } = render(<ComponentUnderTest />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.fillInput(0, '123')

    await pinInput.seeValue(['1', '2', '3'])
    await pinInput.seeIsComplete()
  })

  it('should invoke onComplete when all inputs are filled out', async () => {
    const onComplete = vi.fn()
    const { container } = render(<ComponentUnderTest onValueComplete={onComplete} />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.type('2')
    await pinInput.type('3')

    await pinInput.seeIsComplete()
    await waitFor(() =>
      expect(onComplete).toHaveBeenCalledWith({ value: ['1', '2', '3'], valueAsString: '123', reason: 'input-change' }),
    )
  })

  it('should set one-time-code for autocomplete on the first field', async () => {
    const { container } = render(<ComponentUnderTest otp />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.seeInputAutocomplete(0, 'one-time-code')
    await pinInput.seeInputAutocomplete(1, 'off')
    await pinInput.seeInputAutocomplete(2, 'off')
  })

  it('should replace last input calls onComplete correctly', async () => {
    const onComplete = vi.fn()
    const { container } = render(<ComponentUnderTest onValueComplete={onComplete} />)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.type('2')
    await pinInput.type('3')

    await waitFor(() =>
      expect(onComplete).toHaveBeenCalledWith({ value: ['1', '2', '3'], valueAsString: '123', reason: 'input-change' }),
    )
    onComplete.mockClear()

    await pinInput.seeInputIsFocused(2)
    await pinInput.pressKey('Backspace')
    await pinInput.seeInputValue(2, '')
    await pinInput.dontSeeIsComplete()

    await pinInput.focusInput(2)
    await pinInput.type('3')
    await waitFor(() =>
      expect(onComplete).toHaveBeenCalledWith({ value: ['1', '2', '3'], valueAsString: '123', reason: 'input-change' }),
    )
  })
})

describe('PinInput / Field', () => {
  it('should set input as required', async () => {
    render(<PinInputWithField required />)
    expect((await screen.findAllByRole('textbox', { hidden: true }))[3]).toBeRequired()
  })

  it('should set input as disabled', async () => {
    const { container } = render(<PinInputWithField disabled />)
    await new PinInputModel({ element: container }).seeIsDisabled()
    expect((await screen.findAllByRole('textbox', { hidden: true }))[3]).toBeDisabled()
  })

  it('should set input as readonly', async () => {
    render(<PinInputWithField readOnly />)
    expect((await screen.findAllByRole('textbox', { hidden: true }))[3]).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(<PinInputWithField />)
    expect(await screen.findByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(<PinInputWithField invalid />)
    await screen.findByText('Error Info')
  })

  it('should focus on input when label is clicked', async () => {
    const { container } = render(<PinInputWithField />)
    await user.click(await screen.findByText(/label/i))
    await new PinInputModel({ element: container }).seeInputIsFocused(0)
  })

  it('should not display error text when no error is present', async () => {
    await act(async () => render(<PinInputWithField />))
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should describe the input group with the helper and error text', async () => {
    render(<PinInputWithField invalid />)
    await waitFor(() =>
      expect(screen.getByRole('group', { name: 'Label' })).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })
})

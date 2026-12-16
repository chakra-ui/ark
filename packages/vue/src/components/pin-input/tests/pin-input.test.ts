import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { PinInputModel } from '@zag-js/testing/vitest'
import { vi } from 'vitest'
import { nextTick } from 'vue'
import WithField from '../examples/with-field.vue'
import ComponentUnderTest from './pin-input.test.vue'

type RenderFuncParams = Parameters<typeof render>

async function renderOnNextTick(TestComponent: RenderFuncParams[0], options?: RenderFuncParams[1]) {
  const view = render(TestComponent, options)

  await nextTick()

  return view
}

describe('PinInput', () => {
  it('should have the proper aria labels', async () => {
    await renderOnNextTick(ComponentUnderTest)
    expect(screen.queryAllByLabelText('pin code 1 of 3')).toHaveLength(1)
    expect(screen.queryAllByLabelText('pin code 2 of 3')).toHaveLength(1)
    expect(screen.queryAllByLabelText('pin code 3 of 3')).toHaveLength(1)
  })

  it('should autofocus the first input', async () => {
    const { container } = await renderOnNextTick(ComponentUnderTest, { props: { autoFocus: true } })
    await new PinInputModel({ element: container }).seeInputIsFocused(0)
  })

  it('should move focus to the next item when enter a value', async () => {
    const { container } = await renderOnNextTick(ComponentUnderTest)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.seeInputIsFocused(1)

    await pinInput.type('2')
    await pinInput.seeInputIsFocused(2)
    await pinInput.seeValue(['1', '2', ''])
  })

  it('should clear the previous input when pressing backspace', async () => {
    const { container } = await renderOnNextTick(ComponentUnderTest)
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
    const { container } = await renderOnNextTick(ComponentUnderTest)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.fillInput(0, '123')

    await pinInput.seeValue(['1', '2', '3'])
    await pinInput.seeIsComplete()
  })

  it('should invoke onValueComplete when all inputs are filled out', async () => {
    const onValueComplete = vi.fn()
    const { container } = await renderOnNextTick(ComponentUnderTest, { props: { onValueComplete } })
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.type('2')
    await pinInput.type('3')

    await pinInput.seeIsComplete()
    await waitFor(() =>
      expect(onValueComplete).toHaveBeenCalledWith({
        value: ['1', '2', '3'],
        valueAsString: '123',
        reason: 'input-change',
      }),
    )
  })

  it('should set one-time-code for autocomplete on the first field', async () => {
    const { container } = await renderOnNextTick(ComponentUnderTest, { props: { otp: true } })
    const pinInput = new PinInputModel({ element: container })

    await pinInput.seeInputAutocomplete(0, 'one-time-code')
    await pinInput.seeInputAutocomplete(1, 'off')
    await pinInput.seeInputAutocomplete(2, 'off')
  })

  it('should replace last input calls onValueComplete correctly', async () => {
    const onValueComplete = vi.fn()
    const { container } = await renderOnNextTick(ComponentUnderTest, { props: { onValueComplete } })
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.type('2')
    await pinInput.type('3')

    await waitFor(() =>
      expect(onValueComplete).toHaveBeenCalledWith({
        value: ['1', '2', '3'],
        valueAsString: '123',
        reason: 'input-change',
      }),
    )
    onValueComplete.mockClear()

    await pinInput.seeInputIsFocused(2)
    await pinInput.pressKey('Backspace')
    await pinInput.seeInputValue(2, '')
    await pinInput.dontSeeIsComplete()

    await pinInput.focusInput(2)
    await pinInput.type('3')
    await waitFor(() =>
      expect(onValueComplete).toHaveBeenCalledWith({
        value: ['1', '2', '3'],
        valueAsString: '123',
        reason: 'input-change',
      }),
    )
  })
})

describe('PinInput / Field', () => {
  it('should set input as required', async () => {
    await renderOnNextTick(WithField, { props: { required: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[3]).toBeRequired()
  })

  it('should set input as disabled', async () => {
    const { container } = await renderOnNextTick(WithField, { props: { disabled: true } })
    await new PinInputModel({ element: container }).seeIsDisabled()
  })

  it('should set input as readonly', async () => {
    await renderOnNextTick(WithField, { props: { readOnly: true } })
    expect(screen.getByRole('textbox', { name: /pin code 1 of 3/i })).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    await renderOnNextTick(WithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    await renderOnNextTick(WithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on input when label is clicked', async () => {
    const { container } = await renderOnNextTick(WithField)
    await user.click(screen.getByText(/label/i))
    await new PinInputModel({ element: container }).seeInputIsFocused(0)
  })

  it('should not display error text when no error is present', async () => {
    await renderOnNextTick(WithField)

    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should describe the input group with the helper and error text', async () => {
    await renderOnNextTick(WithField, { props: { invalid: true } })
    await waitFor(() =>
      expect(screen.getByRole('group', { name: 'Label' })).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })
})

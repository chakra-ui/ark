import { render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { NumberInputModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import BindableComponentUnderTest from './tests/number-input-bindable.test.svelte'
import WithField from './tests/number-input-field.test.svelte'
import ComponentUnderTest from './tests/number-input.test.svelte'

describe('NumberInput', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)

    expect(await axe(container)).toHaveNoViolations()
  })

  it('should step with the triggers and invoke onValueChange', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { step: 5, defaultValue: 0, onValueChange } })
    const numberInput = new NumberInputModel({ element: container })

    await user.click(screen.getByText('+1'))
    await numberInput.seeInputValue('5')
    await waitFor(() =>
      expect(onValueChange).toHaveBeenLastCalledWith(expect.objectContaining({ value: 5, formattedValue: '5' })),
    )

    await user.click(screen.getByText('-1'))
    await numberInput.seeInputValue('0')
  })

  it('should step with the arrow keys and use largeStep with Shift', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: 5 } })
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await numberInput.pressKey('ArrowUp')
    await numberInput.seeInputValue('6')

    await user.keyboard('{Shift>}[ArrowUp]{/Shift}')
    await numberInput.seeInputValue('16')

    await numberInput.pressKey('ArrowDown', 2)
    await numberInput.seeInputValue('14')
  })

  it('should use smallStep with Alt held', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: 5, smallStep: 0.5 } })
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await user.keyboard('{Alt>}[ArrowUp]{/Alt}')
    await numberInput.seeInputValue('5.5')
  })

  it('should clamp an out-of-range value on blur', async () => {
    const { container } = render(ComponentUnderTest, { props: { min: 0, max: 10, defaultValue: 15 } })
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.focusInput()
    await numberInput.blurInput()

    await numberInput.seeInputValue('10')
    await numberInput.dontSeeInputIsInvalid()
  })

  it('should keep an out-of-range value when allowOutOfRange is set', async () => {
    const { container } = render(ComponentUnderTest, { props: { allowOutOfRange: true, max: 10, defaultValue: 15 } })
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.seeInputValue('15')
    await numberInput.seeInputIsInvalid()
  })

  it('should disable the increment trigger at max', async () => {
    const { container } = render(ComponentUnderTest, { props: { max: 10, defaultValue: 10 } })
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.seeIncrementTriggerIsDisabled()
    await numberInput.dontSeeDecrementTriggerIsDisabled()
  })

  it('should set the merged data attributes', () => {
    render(ComponentUnderTest)

    expect(screen.getByRole('textbox')).toHaveAttribute('data-number-input-input')
    expect(screen.getByTestId('control')).toHaveAttribute('data-number-input-control')
    expect(screen.getByText('+1')).toHaveAttribute('data-number-input-increment-trigger')
  })

  it('should follow and write back bind:value', async () => {
    const { container } = render(BindableComponentUnderTest)
    const numberInput = new NumberInputModel({ element: container })

    await numberInput.seeInputValue('3')

    await user.click(screen.getByText('set 8'))
    await numberInput.seeInputValue('8')

    await user.click(screen.getByText('+1'))
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('9'))
  })
})

describe('NumberInput / Field', () => {
  it('should set the input as required', () => {
    render(WithField, { props: { required: true } })
    expect(screen.getByRole('textbox', { name: /label/i })).toBeRequired()
  })

  it('should set the input as disabled', async () => {
    const { container } = render(WithField, { props: { disabled: true } })
    await new NumberInputModel({ element: container }).seeInputIsDisabled()
  })

  it('should set the input as read only', async () => {
    const { container } = render(WithField, { props: { readOnly: true } })
    await new NumberInputModel({ element: container }).seeInputIsReadOnly()
  })

  it('should describe the input with the helper text', async () => {
    render(WithField)
    await waitFor(async () =>
      expect(screen.getByRole('textbox', { name: /label/i })).toHaveAccessibleDescription('Additional Info'),
    )
  })

  it('should show the error text only when invalid', () => {
    const { unmount } = render(WithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
    unmount()

    render(WithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveAttribute('aria-invalid', 'true')
  })

  it('should focus the input when the label is clicked', async () => {
    const { container } = render(WithField)
    await user.click(screen.getByText('Label'))
    await new NumberInputModel({ element: container }).seeInputIsFocused()
  })
})

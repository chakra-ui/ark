import user from '@testing-library/user-event'
import { fireEvent, render, screen, waitFor } from '@testing-library/vue'
import NumberInputWithField from './number-input-with-field.test.vue'
import ComponentUnderTest from './number-input.test.vue'

describe('NumberInput', () => {
  it('should handle wheel event when allowMouseWheel is true', async () => {
    render(ComponentUnderTest, { props: { allowMouseWheel: true } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    fireEvent.wheel(input, { deltaY: -1 })

    await waitFor(() => expect(input).toHaveValue('1'))
  })

  it('should clamp value on blur when clampValueOnBlur is true', async () => {
    render(ComponentUnderTest, {
      props: { clampValueOnBlur: true, min: 0, max: 10, defaultValue: '15' },
    })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.tab()

    await waitFor(() => expect(input).toHaveValue('10'))
  })

  it('should allow value to exceed max when allowOverflow is true', async () => {
    render(ComponentUnderTest, { props: { allowOverflow: true, max: 10, defaultValue: '15' } })
    const input = screen.getByRole('spinbutton')
    expect(input).toHaveValue('15')
  })

  it('should handle custom format and parse functions', async () => {
    render(ComponentUnderTest, { props: { formatOptions: { currency: 'USD' }, defaultValue: '5' } })
    const input = screen.getByRole('spinbutton')

    await waitFor(() => expect(input).toHaveValue('5'))
  })

  it('should increment value by step when using increment button', async () => {
    render(ComponentUnderTest, { props: { step: 5, defaultValue: '0' } })
    const incrementBtn = screen.getByText('+1')
    await user.click(incrementBtn)

    const input = screen.getByRole('spinbutton')
    await waitFor(() => expect(input).toHaveValue('5'))
  })

  it.skip('should handle min and max fraction digits', async () => {
    render(ComponentUnderTest, {
      props: {
        defaultValue: '1.00',
        formatOptions: { minimumFractionDigits: 2, maximumFractionDigits: 3 },
      },
    })
    const input = screen.getByRole('spinbutton')
    await waitFor(() => expect(input).toHaveValue('1.00'))
    await user.clear(input)
    await user.type(input, '1.1234')
    await user.tab()
    await waitFor(() => expect(input).toHaveValue('1.123'))
  })
})

describe('NumberInput / valueCommit', () => {
  it('should emit valueCommit on blur but not on each keystroke', async () => {
    const onValueChange = vi.fn()
    const onValueCommit = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange, onValueCommit } })
    const input = screen.getByRole('spinbutton')
    await user.type(input, '12')

    expect(onValueChange).toHaveBeenCalledTimes(2)
    expect(onValueCommit).not.toHaveBeenCalled()

    await user.tab()

    await waitFor(() => expect(onValueCommit).toHaveBeenCalledTimes(1))
    expect(onValueCommit).toHaveBeenCalledWith(expect.objectContaining({ value: '12' }))
  })
})

describe('NumberInput / Field', () => {
  it('should set input as required', async () => {
    render(NumberInputWithField, { props: { required: true } })
    expect(screen.getByRole('spinbutton', { name: /label/i })).toBeRequired()
  })

  it('should set input as disabled', async () => {
    render(NumberInputWithField, { props: { disabled: true } })
    expect(screen.getByRole('spinbutton', { name: /label/i })).toBeDisabled()
  })

  it('should set input as readonly', async () => {
    render(NumberInputWithField, { props: { readOnly: true } })
    expect(screen.getByRole('spinbutton', { name: /label/i })).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(NumberInputWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(NumberInputWithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on input when label is clicked', async () => {
    render(NumberInputWithField)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('spinbutton', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(NumberInputWithField)
    expect(screen.queryByText('Error Info')).not.toBeInTheDocument()
  })
})

describe('NumberInput / largeStep', () => {
  it('should increment by the default largeStep (10 * step) when Shift is held', async () => {
    render(ComponentUnderTest, { props: { defaultValue: '5' } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.keyboard('{Shift>}[ArrowUp]{/Shift}')
    await waitFor(() => expect(input).toHaveValue('15'))
  })

  it('should use an explicit largeStep when Shift is held', async () => {
    render(ComponentUnderTest, { props: { defaultValue: '5', largeStep: 5 } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.keyboard('{Shift>}[ArrowUp]{/Shift}')
    await waitFor(() => expect(input).toHaveValue('10'))
  })

  it('should not use largeStep when Shift is not held', async () => {
    render(ComponentUnderTest, { props: { defaultValue: '5', largeStep: 5 } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.keyboard('[ArrowUp]')
    await waitFor(() => expect(input).toHaveValue('6'))
  })
})

describe('NumberInput / smallStep', () => {
  it('should increment by the default smallStep (step / 10) when Alt is held', async () => {
    render(ComponentUnderTest, { props: { defaultValue: '5' } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.keyboard('{Alt>}[ArrowUp]{/Alt}')
    await waitFor(() => expect(input).toHaveValue('5.1'))
  })

  it('should use an explicit smallStep when Alt is held', async () => {
    render(ComponentUnderTest, { props: { defaultValue: '5', smallStep: 0.5 } })
    const input = screen.getByRole('spinbutton')
    input.focus()
    await user.keyboard('{Alt>}[ArrowUp]{/Alt}')
    await waitFor(() => expect(input).toHaveValue('5.5'))
  })

  it('should render the value in value text without a default slot', async () => {
    const { container } = render(ComponentUnderTest, { props: { defaultValue: '42' } })
    expect(container.querySelector('[data-part="value-text"]')).toHaveTextContent('42')
  })
})

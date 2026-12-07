import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import DatePickerWithField from './date-picker-with-field.test.vue'
import DatePickerWithFieldset from './date-picker-with-fieldset.test.vue'
import ComponentUnderTest from './date-picker.test.vue'

describe('Date Picker', () => {
  it('should be able to lazy mount', async () => {
    render(ComponentUnderTest, {
      props: {
        lazyMount: true,
      },
    })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    render(ComponentUnderTest, {
      props: {
        lazyMount: true,
        unmountOnExit: true,
      },
    })

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should select the typed date on blur by default', async () => {
    const { emitted } = render(ComponentUnderTest)

    await user.type(screen.getByRole('textbox'), '01/15/2024')
    await user.tab()

    await waitFor(() => expect(emitted('valueChange')).toBeDefined())
  })
})

describe('Date Picker / Field', () => {
  it('should set input as required', async () => {
    render(DatePickerWithField, { props: { required: true } })
    expect(screen.getByRole('textbox', { name: /label/i })).toBeRequired()
  })

  it('should set input and trigger as disabled', async () => {
    render(DatePickerWithField, { props: { disabled: true } })
    expect(screen.getByRole('textbox', { name: /label/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  it('should set input as readonly', async () => {
    render(DatePickerWithField, { props: { readOnly: true } })
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveAttribute('readonly')
  })

  it('should display helper text and associate it via aria-describedby', async () => {
    render(DatePickerWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
    await waitFor(() =>
      expect(screen.getByRole('textbox', { name: /label/i })).toHaveAccessibleDescription('Additional Info'),
    )
  })

  it('should set invalid state and associate error text when error is present', async () => {
    render(DatePickerWithField, { props: { invalid: true } })
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('data-invalid', '')
    expect(screen.getByText('Error Info')).toBeInTheDocument()
    await waitFor(() => expect(input).toHaveAccessibleDescription('Error Info Additional Info'))
  })

  it('should focus on input when label is clicked', async () => {
    render(DatePickerWithField)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(DatePickerWithField)
    expect(screen.queryByText('Error Info')).not.toBeInTheDocument()
  })

  it('should allow explicit DatePicker props to override Field context', async () => {
    render(DatePickerWithField, {
      props: { disabled: true, invalid: true, datePickerProps: { disabled: false, invalid: false } },
    })
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toBeEnabled()
    expect(input).not.toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeEnabled()
  })

  it('should assign unique input ids in range mode', async () => {
    render(DatePickerWithField, { props: { datePickerProps: { selectionMode: 'range' } } })
    const inputs = screen.getAllByRole('textbox')
    expect(inputs).toHaveLength(2)
    expect(inputs[0].id).not.toBe(inputs[1].id)
  })
})

describe('Date Picker / Fieldset', () => {
  it('should propagate disabled state from Fieldset context', async () => {
    render(DatePickerWithFieldset, { props: { disabled: true } })
    expect(screen.getByRole('textbox', { name: /label/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  it('should propagate invalid state from Fieldset context', async () => {
    render(DatePickerWithFieldset, { props: { invalid: true } })
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('data-invalid', '')
  })
})

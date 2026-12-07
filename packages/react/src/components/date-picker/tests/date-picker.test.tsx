import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { ComponentUnderTest, DatePickerWithField, DatePickerWithFieldset } from './basic.tsx'

describe('Date Picker', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(<ComponentUnderTest />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should be able to lazy mount', async () => {
    render(<ComponentUnderTest lazyMount />)

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeInTheDocument())

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should lazy mount and unmount on exit', async () => {
    render(<ComponentUnderTest lazyMount unmountOnExit />)

    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    await waitFor(() => expect(screen.getByTestId('positioner')).toBeVisible())

    await user.click(screen.getByRole('button', { name: 'Close calendar' }))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should be fully controlled (true)', async () => {
    render(<ComponentUnderTest open={true} />)

    const closeButton = screen.getByRole('button', { name: 'Close calendar' })

    expect(closeButton).toBeVisible()

    await user.click(closeButton)
    expect(closeButton).toBeVisible()
  })

  it('should be fully controlled (false)', async () => {
    render(<ComponentUnderTest open={false} />)

    const closeButton = screen.queryByRole('button', { name: 'Close calendar' })
    expect(closeButton).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Open calendar' }))
    expect(closeButton).not.toBeInTheDocument()
  })
})

describe('Date Picker / Field', () => {
  it('should set input as required', async () => {
    render(<DatePickerWithField required />)
    expect(screen.getByRole('textbox', { name: /label/i })).toBeRequired()
  })

  it('should set input and trigger as disabled', async () => {
    render(<DatePickerWithField disabled />)
    expect(screen.getByRole('textbox', { name: /label/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  it('should set input as readonly', async () => {
    render(<DatePickerWithField readOnly />)
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveAttribute('readonly')
  })

  it('should display helper text and associate it via aria-describedby', async () => {
    render(<DatePickerWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveAccessibleDescription('Additional Info')
  })

  it('should set invalid state and associate error text when error is present', async () => {
    render(<DatePickerWithField invalid />)
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('data-invalid', '')
    expect(screen.getByText('Error Info')).toBeInTheDocument()
    expect(input).toHaveAccessibleDescription('Error Info Additional Info')
  })

  it('should focus on input when label is clicked', async () => {
    render(<DatePickerWithField />)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('textbox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(<DatePickerWithField />)
    expect(screen.queryByText('Error Info')).not.toBeInTheDocument()
  })

  it('should allow explicit DatePicker props to override Field context', async () => {
    render(<DatePickerWithField disabled invalid datePickerProps={{ disabled: false, invalid: false }} />)
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toBeEnabled()
    expect(input).not.toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeEnabled()
  })

  it('should assign unique input ids in range mode', async () => {
    render(<DatePickerWithField datePickerProps={{ selectionMode: 'range' }} />)
    const inputs = screen.getAllByRole('textbox')
    expect(inputs).toHaveLength(2)
    expect(inputs[0].id).not.toBe(inputs[1].id)
  })
})

describe('Date Picker / Fieldset', () => {
  it('should propagate disabled state from Fieldset context', async () => {
    render(<DatePickerWithFieldset disabled />)
    expect(screen.getByRole('textbox', { name: /label/i })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Open calendar' })).toBeDisabled()
  })

  it('should propagate invalid state from Fieldset context', async () => {
    render(<DatePickerWithFieldset invalid />)
    const input = screen.getByRole('textbox', { name: /label/i })
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('data-invalid', '')
  })
})

import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './basic.test.vue'
import ControlledComponentUnderTest from './controlled-editable.test.vue'
import EditableWithField from './editable-with-field.test.vue'

describe('Editable', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should start editing from the focused preview and commit with Enter', async () => {
    const onCommit = vi.fn()
    render(ComponentUnderTest, { props: { onCommit } })

    const preview = screen.getByRole('button', { name: 'Placeholder' })
    preview.focus()
    await user.keyboard('{Enter}')

    const input = screen.getByRole('textbox')
    expect(input).not.toHaveAttribute('hidden')

    await user.type(input, 'React{Enter}')

    expect(onCommit).toHaveBeenCalledWith(expect.objectContaining({ text: 'React', reason: 'enter-key' }))
    await waitFor(() => expect(input).toHaveAttribute('hidden'))
  })

  it('should commit the typed text and render it in the preview', async () => {
    render(ComponentUnderTest)

    await user.click(screen.getByText('Placeholder'))

    const input = screen.getByRole('textbox')
    await user.type(input, 'React{enter}')

    await screen.findByText('React')
  })

  it('should be possible to dbl click the preview to enter a value', async () => {
    render(ComponentUnderTest, { props: { activationMode: 'dblclick' } })

    await user.click(screen.getByText('Placeholder'))
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()

    await user.dblClick(screen.getByText('Placeholder'))

    const input = screen.getByRole('textbox')
    await user.type(input, 'React{enter}', { delay: 10 })
    await screen.findByText('React')
  })

  it('should be possible to edit an existing value and save it with a button', async () => {
    render(ComponentUnderTest, { props: { activationMode: 'dblclick', initialValue: 'React' } })

    await user.click(screen.getByRole('button', { name: 'Edit' }))

    const input = screen.getByRole('textbox')
    await waitFor(() => expect(input).toHaveValue('React'))
    await user.clear(input)
    await user.type(input, 'Solid', { delay: 10 })
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await screen.findByText('Solid')
  })

  it('should discard the text and hide the input when cancelled', async () => {
    const onCommit = vi.fn()
    render(ComponentUnderTest, { props: { activationMode: 'dblclick', initialValue: 'React', onCommit } })

    await user.dblClick(screen.getByText('React'))

    const input = screen.getByRole('textbox')
    expect(input).not.toHaveAttribute('hidden')

    await user.type(input, ' and Solid')
    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    expect(input).toHaveAttribute('hidden')
    expect(onCommit).not.toHaveBeenCalled()
    expect(screen.getByText('React')).toBeInTheDocument()
  })

  it('should not call onCommit when the text did not change', async () => {
    const onCommit = vi.fn()
    render(ComponentUnderTest, { props: { initialValue: 'React', onCommit } })

    await user.click(screen.getByText('React'))
    await user.type(screen.getByRole('textbox'), '{Enter}')

    await waitFor(() => expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('hidden'))
    expect(onCommit).not.toHaveBeenCalled()
  })
})

describe('Editable / Controlled', () => {
  it('should follow the editingValue prop', async () => {
    render(ControlledComponentUnderTest)

    const input = screen.getByRole('textbox', { hidden: true })
    expect(input).toHaveAttribute('hidden')

    await user.click(screen.getByRole('button', { name: 'Start' }))
    await waitFor(() => expect(input).not.toHaveAttribute('hidden'))

    await user.type(input, '{Escape}')
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent('null'))
    expect(input).toHaveAttribute('hidden')
  })
})

describe('Editable / Field', () => {
  it('should set editable as required', async () => {
    render(EditableWithField, { props: { required: true } })
    expect(screen.getByRole('textbox', { hidden: true })).toBeRequired()
  })

  it('should set editable as disabled', async () => {
    render(EditableWithField, { props: { disabled: true } })
    expect(screen.getByRole('textbox', { hidden: true })).toBeDisabled()
  })

  it('should not start editing when the field is read-only', async () => {
    render(EditableWithField, { props: { readOnly: true } })
    const preview = screen.getByText('Placeholder')
    expect(preview).toHaveAttribute('data-readonly')
    await user.dblClick(preview)
    expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('hidden')
  })

  it('should label the input with the field label', async () => {
    render(EditableWithField)
    const input = screen.getByRole('textbox', { hidden: true })
    expect(screen.getByText('Label')).toHaveAttribute('for', input.id)
  })

  it('should display helper text', async () => {
    render(EditableWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(EditableWithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { hidden: true })).toHaveAttribute('aria-invalid', 'true')
  })

  it('should not display error text when no error is present', async () => {
    render(EditableWithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

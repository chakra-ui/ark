import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { EditableModel } from '@zag-js/testing/vitest'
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
    const { container } = render(ComponentUnderTest, { props: { onCommit } })
    const editable = new EditableModel({ element: container, interactionType: 'keyboard' })

    await editable.clickPreview()
    await editable.seeInput()

    await user.type(screen.getByRole('textbox'), 'React{Enter}')

    await waitFor(() =>
      expect(onCommit).toHaveBeenCalledWith(expect.objectContaining({ text: 'React', reason: 'enter-key' })),
    )
    await editable.dontSeeInput()
  })

  it('should commit the typed text and render it in the preview', async () => {
    const { container } = render(ComponentUnderTest)
    const editable = new EditableModel({ element: container })

    await editable.clickPreview()
    await editable.seeInput()

    await user.type(screen.getByRole('textbox'), 'React{Enter}')

    await editable.dontSeeInput()
    await editable.seePreviewText('React')
  })

  it('should discard the text with Escape', async () => {
    const onCommit = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { initialValue: 'React', onCommit } })
    const editable = new EditableModel({ element: container, interactionType: 'keyboard' })

    await editable.clickPreview()
    await editable.seeInputValue('React')
    await user.type(screen.getByRole('textbox'), ' and Solid')
    await editable.seeInputValue('React and Solid')

    await editable.pressKey('Escape')

    await editable.dontSeeInput()
    await editable.seePreviewText('React')
    await editable.seePreviewIsFocused()
    expect(onCommit).not.toHaveBeenCalled()
  })

  it('should be possible to dbl click the preview to enter a value', async () => {
    const { container } = render(ComponentUnderTest, { props: { activationMode: 'dblclick' } })
    const editable = new EditableModel({ element: container })

    await editable.clickPreview()
    await editable.dontSeeInput()
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument()

    await editable.doubleClickPreview()
    await editable.seeInput()

    await user.type(screen.getByRole('textbox'), 'React{Enter}')
    await editable.seePreviewText('React')
  })

  it('should be possible to edit an existing value and save it with a button', async () => {
    const { container } = render(ComponentUnderTest, { props: { activationMode: 'dblclick', initialValue: 'React' } })
    const editable = new EditableModel({ element: container })

    await user.click(screen.getByRole('button', { name: 'Edit' }))

    await editable.seeInputValue('React')
    await user.clear(screen.getByRole('textbox'))
    await user.type(screen.getByRole('textbox'), 'Solid')
    await user.click(screen.getByRole('button', { name: 'Save' }))

    await editable.seePreviewText('Solid')
  })

  it('should discard the text and hide the input when cancelled', async () => {
    const onCommit = vi.fn()
    const { container } = render(ComponentUnderTest, {
      props: { activationMode: 'dblclick', initialValue: 'React', onCommit },
    })
    const editable = new EditableModel({ element: container })

    await editable.doubleClickPreview()
    await editable.seeInput()

    await user.type(screen.getByRole('textbox'), ' and Solid')
    await user.click(screen.getByRole('button', { name: 'Cancel' }))

    await editable.dontSeeInput()
    expect(onCommit).not.toHaveBeenCalled()
    await editable.seePreviewText('React')
  })

  it('should not call onCommit when the text did not change', async () => {
    const onCommit = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { initialValue: 'React', onCommit } })
    const editable = new EditableModel({ element: container })

    await editable.clickPreview()
    await editable.seeInput()
    await user.type(screen.getByRole('textbox'), '{Enter}')

    await editable.dontSeeInput()
    expect(onCommit).not.toHaveBeenCalled()
  })
})

describe('Editable / Controlled', () => {
  it('should follow the editingValue prop', async () => {
    const { container } = render(ControlledComponentUnderTest)
    const editable = new EditableModel({ element: container })

    await editable.dontSeeInput()

    await user.click(screen.getByRole('button', { name: 'Start' }))
    await editable.seeInput()

    await user.type(screen.getByRole('textbox'), '{Escape}')
    await waitFor(() => expect(screen.getByTestId('editing')).toHaveTextContent('null'))
    await editable.dontSeeInput()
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
    const { container } = render(EditableWithField, { props: { readOnly: true } })
    const editable = new EditableModel({ element: container })
    expect(screen.getByText('Placeholder')).toHaveAttribute('data-readonly')
    await editable.doubleClickPreview()
    await editable.dontSeeInput()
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

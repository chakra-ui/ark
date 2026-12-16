import user from '@testing-library/user-event'
import { TagsInputModel } from '@zag-js/testing/vitest'
import { render, screen, waitFor } from '@testing-library/vue'
import WithField from '../examples/with-field.vue'
import ComponentUnderTest from './tags-input.test.vue'

describe('TagsInput', () => {
  it('should allow to add a new item', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.addItem('angular')

    await tagsInput.seeItems(['react', 'solid', 'vue', 'angular'])
    await tagsInput.seeInputValue('')
    expect(screen.queryByText('angular')).toHaveAttribute('data-tags-input-item-text')
  })

  it('should allow to add and delete a new item', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })
    await tagsInput.addItem('angular')

    expect(screen.queryByText('angular')).toHaveAttribute('data-tags-input-item-text')

    await tagsInput.pressKey('ArrowLeft')
    await tagsInput.seeItemIsHighlighted('angular')

    await tagsInput.pressKey('Delete')
    await tagsInput.dontSeeItem('angular')
  })

  it('should remove the last item with Backspace', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.focusInput()
    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItemIsHighlighted('vue')

    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItems(['react', 'solid'])
    await tagsInput.seeInputIsFocused()
  })

  it('should submit each tag as its own value under name', async () => {
    const form = document.body.appendChild(document.createElement('form'))
    render(ComponentUnderTest, { props: { name: 'frameworks' }, container: form })
    const tagsInput = new TagsInputModel({ element: form })
    expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue'])

    await tagsInput.clickItemRemoveTrigger('solid')
    await tagsInput.dontSeeItem('solid')
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'vue']))
  })

  it('should allow to modify an added item', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })
    await tagsInput.addItem('angular')

    await tagsInput.seeItem('angular')

    expect(await screen.findByText('angular')).toHaveAttribute('data-tags-input-item-text')

    await tagsInput.pressKey('ArrowLeft', 2)
    await tagsInput.seeItemIsHighlighted('vue')
    await tagsInput.addItem('svelte')

    await tagsInput.seeItem('svelte')
  })

  it('should clear all item when clear all button is clicked', async () => {
    const { container } = render(ComponentUnderTest)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.seeItems(['react', 'solid', 'vue'])
    await tagsInput.clickClearTrigger()

    await tagsInput.seeNumberOfItems(0)
    expect(screen.queryByText('react')).not.toBeInTheDocument()
  })
})

describe('TagsInput / Field', () => {
  it('should set tags input as required', async () => {
    render(WithField, { props: { required: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeRequired()
  })

  it('should set tags input as disabled', async () => {
    render(WithField, { props: { disabled: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeDisabled()
  })

  it('should set tags input as readonly', async () => {
    render(WithField, { props: { readOnly: true } })
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(WithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(WithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on tags input when label is clicked', async () => {
    const { container } = render(WithField)
    await user.click(screen.getByText(/label/i))
    await new TagsInputModel({ element: container }).seeInputIsFocused()
  })

  it('should not display error text when no error is present', async () => {
    render(WithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should describe the input with the helper and error text', async () => {
    render(WithField, { props: { invalid: true } })
    expect(await screen.findByPlaceholderText('Add Framework')).toHaveAccessibleDescription(
      'Additional Info Error Info',
    )
  })
})

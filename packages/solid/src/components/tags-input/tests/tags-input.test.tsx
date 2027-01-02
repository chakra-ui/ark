import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { TagsInputModel } from '@zag-js/testing/vitest'
import { WithCombobox } from '../examples/with-combobox.tsx'
import { ComponentUnderTest, TagsInputWithField } from './basic.tsx'

describe('TagsInput', () => {
  it('should allow to add a new item', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.addItem('angular')

    await tagsInput.seeItems(['react', 'solid', 'vue', 'angular'])
    await tagsInput.seeInputValue('')
  })

  it('should allow to add and delete a new item', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const tagsInput = new TagsInputModel({ element: container })
    await tagsInput.addItem('angular')

    expect(screen.queryByText('angular')).toHaveAttribute('data-tags-input-item-text')

    await tagsInput.pressKey('ArrowLeft')
    await tagsInput.seeItemIsHighlighted('angular')

    await tagsInput.pressKey('Delete')
    await tagsInput.dontSeeItem('angular')
  })

  it('should remove the last item with Backspace', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.focusInput()
    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItemIsHighlighted('vue')

    await tagsInput.pressKey('Backspace')
    await tagsInput.seeItems(['react', 'solid'])
    await tagsInput.seeInputIsFocused()
  })

  it('should submit each tag as its own value under name', async () => {
    const { container } = render(() => (
      <form>
        <ComponentUnderTest name="frameworks" />
      </form>
    ))
    const form = container.querySelector('form') as HTMLFormElement
    const tagsInput = new TagsInputModel({ element: container })
    expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'solid', 'vue'])

    await tagsInput.clickItemRemoveTrigger('solid')
    await tagsInput.dontSeeItem('solid')
    await waitFor(() => expect(new FormData(form).getAll('frameworks')).toEqual(['react', 'vue']))
  })

  it('should allow to modify an added item', async () => {
    const { container } = render(() => <ComponentUnderTest />)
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
    const { container } = render(() => <ComponentUnderTest />)
    const tagsInput = new TagsInputModel({ element: container })

    await tagsInput.seeItems(['react', 'solid', 'vue'])
    await tagsInput.clickClearTrigger()

    await tagsInput.seeNumberOfItems(0)
    expect(screen.queryByText('react')).not.toBeInTheDocument()
  })
})

describe('TagsInput / Field', () => {
  it('should describe the input with the helper and error text', async () => {
    render(() => <TagsInputWithField invalid />)
    await waitFor(() =>
      expect(screen.getByRole('textbox', { name: /label/i })).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })

  it('should set combobox as required', async () => {
    render(() => <TagsInputWithField required />)
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeRequired()
  })

  it('should set input as disabled', async () => {
    render(() => <TagsInputWithField disabled />)
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toBeDisabled()
  })

  it('should set input as readonly', async () => {
    render(() => <TagsInputWithField readOnly />)
    expect(screen.getAllByRole('textbox', { hidden: true })[1]).toHaveAttribute('readonly')
  })

  it('should display helper text', async () => {
    render(() => <TagsInputWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(() => <TagsInputWithField invalid />)
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on input when label is clicked', async () => {
    const { container } = render(() => <TagsInputWithField />)
    await user.click(screen.getByText(/label/i))
    await new TagsInputModel({ element: container }).seeInputIsFocused()
  })

  it('should not display error text when no error is present', async () => {
    render(() => <TagsInputWithField />)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

describe('TagsInput / With Combobox', () => {
  it('should highlight the filtered items with the keyboard', async () => {
    render(() => <WithCombobox />)
    await user.type(screen.getByRole('combobox'), 'vue')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(1))
    await user.keyboard('{ArrowDown}')
    await waitFor(() => expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('data-highlighted'))
  })
})

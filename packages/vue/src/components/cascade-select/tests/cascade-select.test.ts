import user from '@testing-library/user-event'
import { render, screen, waitFor } from '@testing-library/vue'
import { vi } from 'vitest'
import CascadeSelectWithField from './field.test.vue'
import ComponentUnderTest from './cascade-select.test.vue'

const getItem = (text: string) => screen.getByText(text).closest('[role="treeitem"]')

describe('CascadeSelect', () => {
  it('should open panel on trigger click', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await waitFor(() => expect(screen.getByRole('treeitem', { name: 'Fruits' })).toBeInTheDocument())
    expect(screen.getByRole('treeitem', { name: 'Vegetables' })).toBeInTheDocument()
  })

  it('should navigate to child panel on branch item click', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await waitFor(() => expect(screen.getByRole('treeitem', { name: 'Apple' })).toBeInTheDocument())
    expect(screen.getByRole('treeitem', { name: 'Banana' })).toBeInTheDocument()
  })

  it('should select a leaf item and display it in the trigger', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await user.click(screen.getByRole('treeitem', { name: 'Apple' }))

    await waitFor(() => expect(trigger).toHaveTextContent('Apple'))
  })

  it('should call onValueChange when a leaf item is selected', async () => {
    const onValueChange = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await user.click(screen.getByRole('treeitem', { name: 'Apple' }))

    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  })

  it('should call onOpenChange when opened', async () => {
    const onOpenChange = vi.fn()
    render(ComponentUnderTest, { props: { onOpenChange } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1))
  })

  it('should be disabled when disabled is true', async () => {
    render(ComponentUnderTest, { props: { disabled: true } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    expect(trigger).toBeDisabled()
  })

  it('should be read-only when readOnly is true', async () => {
    render(ComponentUnderTest, { props: { readOnly: true } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await waitFor(() => expect(screen.queryByRole('treeitem', { name: 'Fruits' })).not.toBeInTheDocument())
  })

  it('should be able to lazy mount its panel', async () => {
    render(ComponentUnderTest, { props: { lazyMount: true } })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('combobox', { name: 'Category' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should be able to lazy mount and unmount its panel', async () => {
    render(ComponentUnderTest, { props: { lazyMount: true, unmountOnExit: true } })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await user.click(screen.getByRole('combobox', { name: 'Category' }))
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await user.click(screen.getByRole('combobox', { name: 'Category' }))
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })

  it('should focus on trigger when label is clicked', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByText('Category'))
    expect(screen.getByRole('combobox', { name: 'Category' })).toHaveFocus()
  })

  it('should show the default value in the trigger', async () => {
    render(ComponentUnderTest, { props: { defaultValue: [['fruits', 'apple']] } })
    expect(screen.getByRole('combobox', { name: 'Category' })).toHaveTextContent('Fruits / Apple')
    expect(screen.getByRole('button', { name: 'Clear value' })).toBeVisible()
  })

  it('should clear the value when the clear trigger is clicked', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)
    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await user.click(screen.getByRole('treeitem', { name: 'Apple' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Fruits / Apple'))

    await user.click(screen.getByRole('button', { name: 'Clear value' }))
    await waitFor(() => expect(trigger).toHaveTextContent('Select a category'))
  })

  it('should select multiple values', async () => {
    render(ComponentUnderTest, { props: { multiple: true } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)
    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await user.click(screen.getByRole('treeitem', { name: 'Apple' }))
    await user.click(screen.getByRole('treeitem', { name: 'Vegetables' }))
    await user.click(screen.getByRole('treeitem', { name: 'Carrot' }))

    await waitFor(() => expect(trigger).toHaveTextContent('Apple, Carrot'))
  })

  it('should select a branch item when allowParentSelection is true', async () => {
    render(ComponentUnderTest, { props: { allowParentSelection: true } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)
    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))

    await waitFor(() => expect(trigger).toHaveTextContent('Fruits'))
  })

  it('should keep the default placement when positioning only sets the gutter', async () => {
    render(ComponentUnderTest, { props: { positioning: { gutter: 4 } } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)

    await waitFor(() => expect(trigger).toHaveAttribute('data-placement', 'bottom-start'))
  })

  it('should select an item with the keyboard', async () => {
    const onValueChange = vi.fn()
    render(ComponentUnderTest, { props: { onValueChange } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.tab()
    await user.keyboard('[ArrowDown]')
    await waitFor(() => expect(getItem('Fruits')).toHaveAttribute('data-highlighted'))

    await user.keyboard('[ArrowRight]')
    await waitFor(() => expect(getItem('Apple')).toHaveAttribute('data-highlighted'))

    await user.keyboard('[Enter]')
    await waitFor(() =>
      expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: [['fruits', 'apple']] })),
    )
    expect(trigger).toHaveTextContent('Fruits / Apple')
  })

  it('should close on an outside click by default', async () => {
    render(ComponentUnderTest)

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'))

    await user.click(document.body)
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'false'))
  })

  it('should stay open on an outside click when dismissable is false', async () => {
    render(ComponentUnderTest, { props: { dismissable: false } })

    const trigger = screen.getByRole('combobox', { name: 'Category' })
    await user.click(trigger)
    await waitFor(() => expect(trigger).toHaveAttribute('aria-expanded', 'true'))

    await user.click(document.body)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
  })
})

describe('CascadeSelect / Field', () => {
  it('should describe the trigger with the helper and error text', async () => {
    render(CascadeSelectWithField, { props: { invalid: true } })
    await waitFor(() =>
      expect(screen.getByRole('combobox', { name: 'Label' })).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })

  it('should sync the value to the hidden input', async () => {
    const { container } = render(CascadeSelectWithField)

    await user.click(screen.getByRole('combobox', { name: 'Label' }))
    await user.click(screen.getByRole('treeitem', { name: 'Fruits' }))
    await user.click(screen.getByRole('treeitem', { name: 'Apple' }))

    await waitFor(() => expect(container.querySelector('input[hidden]')).toHaveValue('fruits,apple'))
  })

  it('should set trigger as disabled', async () => {
    render(CascadeSelectWithField, { props: { disabled: true } })
    expect(screen.getByRole('combobox')).toBeDisabled()
  })

  it('should set trigger as readonly', async () => {
    render(CascadeSelectWithField, { props: { readOnly: true } })
    expect(screen.getByRole('combobox')).toHaveAttribute('data-readonly')
  })

  it('should display helper text', async () => {
    render(CascadeSelectWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(CascadeSelectWithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should not display error text when no error is present', async () => {
    render(CascadeSelectWithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

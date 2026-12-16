import user from '@testing-library/user-event'
import { fireEvent, render, screen, waitFor } from '@testing-library/vue'
import { ComboboxModel } from '@zag-js/testing/vitest'
import ComboboxWithField from './combobox-with-field.test.vue'
import ComponentUnderTest from './combobox.test.vue'

describe('Combobox', () => {
  it('should show options on click', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    expect(screen.getByRole('option', { hidden: true, name: 'React' })).not.toBeVisible()

    await combobox.clickTrigger()
    await combobox.seeContent()
    await waitFor(() => expect(screen.getByRole('option', { name: 'React' })).toBeVisible())
  })

  it('should handle item selection', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()

    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await combobox.seeInputValue('React')
  })

  it('should select an item with the keyboard', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework', interactionType: 'keyboard' })

    await combobox.focusInput()
    await combobox.pressKey('ArrowDown')
    await combobox.seeContent()
    await combobox.pressKey('ArrowDown')
    await waitFor(() => expect(screen.getByRole('option', { name: 'Solid' })).toHaveAttribute('data-highlighted'))

    await combobox.pressKey('Enter')
    await combobox.seeInputValue('Solid')
    await combobox.dontSeeContent()
  })

  it('should close the list on Escape', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework', interactionType: 'keyboard' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    await combobox.focusInput()
    await combobox.pressKey('Escape')
    await combobox.dontSeeContent()
  })

  it('should call onValueChange when item is selected', async () => {
    const onValueChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onValueChange } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()

    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  })

  it('should emit select when item is selected', async () => {
    const onSelect = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onSelect } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()

    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await waitFor(() =>
      expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ value: ['react'], itemValue: 'react' })),
    )
  })

  it('should open menu when onOpenChange is called', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onOpenChange } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1))
  })

  it('should be read-only when readOnly is true', async () => {
    const { container } = render(ComponentUnderTest, { props: { readOnly: true } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.dontSeeContent()
    await waitFor(() => expect(screen.queryByText('React')).not.toBeVisible())
  })

  it('should be able to lazy mount its items', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await combobox.clickTrigger()
    await combobox.seeContent()
    expect(screen.getByTestId('positioner')).toBeVisible()
  })

  it('should be able to lazy mount and unmount its items', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true, unmountOnExit: true } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await combobox.clickTrigger()
    await combobox.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await combobox.clickTrigger()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })
})

describe('Combobox / Field', () => {
  it('should set combobox as required', async () => {
    render(ComboboxWithField, { props: { required: true } })
    expect(screen.getByRole('combobox', { name: /label/i })).toBeRequired()
  })

  it('should set combobox as disabled', async () => {
    const { container } = render(ComboboxWithField, { props: { disabled: true } })
    await new ComboboxModel({ element: container, label: /label/i }).seeInputIsDisabled()
  })

  it('should set combobox as readonly', async () => {
    const { container } = render(ComboboxWithField, { props: { readOnly: true } })
    await new ComboboxModel({ element: container, label: /label/i }).seeInputIsReadOnly()
  })

  it('should display helper text', async () => {
    render(ComboboxWithField)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(ComboboxWithField, { props: { invalid: true } })
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on combobox when label is clicked', async () => {
    render(ComboboxWithField)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('combobox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(ComboboxWithField)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

import { act, fireEvent, render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'
import { ComboboxModel } from '@zag-js/testing/vitest'
import { axe } from 'vitest-axe'
import { ChipsUnderTest, ComboboxWithField, ComponentUnderTest } from './basic.tsx'

describe('Combobox', () => {
  it('should have no a11y violations', async () => {
    const { container } = await act(async () => render(<ComponentUnderTest />))
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show options on click', async () => {
    const { container } = render(<ComponentUnderTest />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    expect(screen.getByRole('option', { hidden: true, name: 'React' })).not.toBeVisible()

    await combobox.clickTrigger()

    await combobox.seeContent()
    await waitFor(() => expect(screen.getByText('Open')).toHaveAttribute('aria-expanded', 'true'))
    await waitFor(() => expect(screen.getByRole('option', { name: 'React' })).toBeVisible())
  })

  it('should handle item selection', async () => {
    const { container } = render(<ComponentUnderTest />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await combobox.seeInputValue('React')
  })

  it('should select an item with the keyboard', async () => {
    const { container } = render(<ComponentUnderTest />)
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
    const { container } = render(<ComponentUnderTest />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework', interactionType: 'keyboard' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    await combobox.focusInput()
    await combobox.pressKey('Escape')
    await combobox.dontSeeContent()
  })

  it('should submit the selected value with the hidden input', async () => {
    const { container } = render(<ComponentUnderTest name="framework" />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await waitFor(() => expect(screen.getByTestId('hidden-input')).toHaveValue('react'))
    expect(screen.getByTestId('hidden-input')).toHaveAttribute('name', 'framework')
  })

  it('should call onValueChange when item is selected', async () => {
    const onValueChange = vi.fn()
    const { container } = render(<ComponentUnderTest onValueChange={onValueChange} />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  })

  it('should open menu when onOpenChange is called', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(<ComponentUnderTest onOpenChange={onOpenChange} />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1))
  })

  it('should be read-only when readOnly is true', async () => {
    const { container } = render(<ComponentUnderTest readOnly />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.dontSeeContent()
    expect(screen.queryByText('React')).not.toBeVisible()
  })

  it('should be able to lazy mount its items', async () => {
    const { container } = render(<ComponentUnderTest lazyMount />)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    expect(screen.queryByText('React')).not.toBeInTheDocument()

    await combobox.clickTrigger()
    await combobox.seeContent()
    expect(screen.getByTestId('positioner')).toBeVisible()
  })

  it('should be able to lazy mount and unmount its items', async () => {
    const { container } = render(<ComponentUnderTest lazyMount unmountOnExit />)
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
    render(<ComboboxWithField required />)
    expect(await screen.findByRole('combobox', { name: /label/i })).toBeRequired()
  })

  it('should set combobox as disabled', async () => {
    const { container } = render(<ComboboxWithField disabled />)
    await new ComboboxModel({ element: container, label: /label/i }).seeInputIsDisabled()
  })

  it('should set combobox as readonly', async () => {
    const { container } = render(<ComboboxWithField readOnly />)
    await new ComboboxModel({ element: container, label: /label/i }).seeInputIsReadOnly()
  })

  it('should display helper text', async () => {
    render(<ComboboxWithField />)
    expect(await screen.findByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(<ComboboxWithField invalid />)
    expect(await screen.findByText('Error Info')).toBeInTheDocument()
  })

  it('should focus on combobox when label is clicked', async () => {
    render(<ComboboxWithField />)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('combobox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(<ComboboxWithField />)
    await screen.findByRole('combobox', { name: /label/i })
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should remove a chip with its remove trigger', async () => {
    render(<ChipsUnderTest />)
    expect(screen.getByRole('toolbar', { name: 'Frameworks' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Remove React' }))

    await waitFor(() =>
      expect(screen.queryByText('React', { selector: '[data-combobox-chip]' })).not.toBeInTheDocument(),
    )
    expect(screen.getByText('Solid', { selector: '[data-combobox-chip]' })).toBeInTheDocument()
  })

  it('should focus then remove the last chip with Backspace', async () => {
    render(<ChipsUnderTest />)
    const input = screen.getByRole('combobox', { name: 'Frameworks' })

    await user.click(input)
    await user.keyboard('{Backspace}')
    await waitFor(() => expect(screen.getByText('Solid', { selector: '[data-combobox-chip]' })).toHaveFocus())

    await user.keyboard('{Backspace}')
    await waitFor(() =>
      expect(screen.queryByText('Solid', { selector: '[data-combobox-chip]' })).not.toBeInTheDocument(),
    )
  })
})

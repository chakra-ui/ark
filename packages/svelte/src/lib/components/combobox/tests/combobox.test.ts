import { fireEvent, render, screen, waitFor } from '@testing-library/svelte'
import user from '@testing-library/user-event'
import { ComboboxModel } from '@zag-js/testing/vitest'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'
import ComponentUnderTest from './combobox.test.svelte'
import ComboboxWithField from './combobox-with-field.test.svelte'

const settle = () => new Promise((resolve) => setTimeout(resolve))

describe('Combobox', () => {
  it('should have no a11y violations', async () => {
    const { container } = render(ComponentUnderTest)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should show options on click', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    expect(await screen.findByRole('option', { hidden: true, name: 'React' })).not.toBeVisible()

    await combobox.clickTrigger()

    await combobox.seeContent()
    await waitFor(() => expect(screen.getByText('Open')).toHaveAttribute('aria-expanded', 'true'))
    await waitFor(() => expect(screen.getByRole('option', { name: 'React' })).toBeVisible())
  })

  it('should handle item selection', async () => {
    const { container } = render(ComponentUnderTest)
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()

    await fireEvent.click(screen.getByRole('option', { name: 'React' }))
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

    await fireEvent.click(screen.getByRole('option', { name: 'React' }))
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
    expect(onValueChange).toHaveBeenCalledWith(expect.objectContaining({ value: ['react'] }))
  })

  it('should open menu when onOpenChange is called', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { onOpenChange } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()
    await combobox.seeContent()
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1))
    expect(onOpenChange).toHaveBeenCalledWith(expect.objectContaining({ open: true }))
  })

  it('should be read-only when readOnly is true', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(ComponentUnderTest, { props: { readOnly: true, onOpenChange } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })

    await combobox.clickTrigger()

    await combobox.seeInputIsReadOnly()
    await combobox.dontSeeContent()
    expect(screen.getByText('Open')).toHaveAttribute('aria-expanded', 'false')
    expect(await screen.findByText('React')).not.toBeVisible()
    expect(onOpenChange).not.toHaveBeenCalled()
  })

  it('should be able to lazy mount its items', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    await settle()
    expect(screen.queryByText('React')).not.toBeInTheDocument()

    await combobox.clickTrigger()
    await combobox.seeContent()
    expect(screen.getByTestId('positioner')).toBeVisible()
    expect(screen.getByRole('option', { name: 'React' })).toBeVisible()
  })

  it('should be able to lazy mount and unmount its items', async () => {
    const { container } = render(ComponentUnderTest, { props: { lazyMount: true, unmountOnExit: true } })
    const combobox = new ComboboxModel({ element: container, label: 'Framework' })
    await settle()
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
    expect(await screen.findByRole('combobox', { name: /label/i })).toBeRequired()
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
    expect(await screen.findByText('Additional Info')).toBeInTheDocument()
  })

  it('should display error text when error is present', async () => {
    render(ComboboxWithField, { props: { invalid: true } })
    expect(await screen.findByText('Error Info')).toBeVisible()
    expect(screen.getByRole('combobox', { name: /label/i })).toHaveAttribute('aria-invalid', 'true')
  })

  it('should focus on combobox when label is clicked', async () => {
    render(ComboboxWithField)
    await user.click(screen.getByText(/label/i))
    expect(screen.getByRole('combobox', { name: /label/i })).toHaveFocus()
  })

  it('should not display error text when no error is present', async () => {
    render(ComboboxWithField)
    await screen.findByRole('combobox', { name: /label/i })
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })
})

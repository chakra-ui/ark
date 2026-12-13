import { render, screen, waitFor } from '@solidjs/testing-library'
import { SelectModel } from '@zag-js/testing/vitest'
import { Select, createListCollection } from '@ark-ui/solid/select'
import { ComponentUnderTest } from './basic.tsx'
import { SelectWithField } from './field.tsx'
import { SelectWithHiddenInput } from './hidden-input.tsx'

describe('Select', () => {
  it('should handle item selection', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.selectOption('React')
    await select.seeValueText('React')
  })

  it('should select an item with the keyboard', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const select = new SelectModel({ element: container, label: 'Framework', interactionType: 'keyboard' })

    await select.selectOption('Vue')
    await select.seeValueText('Vue')
    await select.seeTriggerIsFocused()
  })

  it('should close on select', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.selectOption('React')
    await select.dontSeeContent()
  })

  it('should be disabled when disabled is true', async () => {
    render(() => <ComponentUnderTest disabled />)
    const trigger = screen.getByRole('combobox', { name: 'Framework' })

    expect(trigger).toBeDisabled()
  })

  it('should not select a disabled item', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.clickTrigger()
    await select.seeItemIsDisabled('Svelte')
    await select.clickItem('Svelte')
    await select.dontSeeItemIsSelected('Svelte')
  })

  it('should handle multiple selection', async () => {
    const { container } = render(() => <ComponentUnderTest multiple />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.selectOption('React')
    await select.selectOption('Vue')
    await select.seeValueText('React, Vue')
  })

  it('should call onValueChange when item is selected', async () => {
    const onValueChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest onValueChange={onValueChange} />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.selectOption('React')
    await waitFor(() => expect(onValueChange).toHaveBeenCalledTimes(1))
  })

  it('should open menu when onOpenChange is called', async () => {
    const onOpenChange = vi.fn()
    const { container } = render(() => <ComponentUnderTest onOpenChange={onOpenChange} />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.clickTrigger()
    await select.seeContent()
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledTimes(1))
  })

  it('should be read-only when readOnly is true', async () => {
    const { container } = render(() => <ComponentUnderTest readOnly />)
    const select = new SelectModel({ element: container, label: 'Framework' })

    await select.clickTrigger()
    await select.dontSeeContent()
    expect(screen.getByRole('combobox', { name: 'Framework' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByText('React', { ignore: 'option' })).not.toBeVisible()
  })

  it('should be able to lazy mount its items', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount />)
    const select = new SelectModel({ element: container, label: 'Framework' })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await select.clickTrigger()
    await select.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()
  })

  it('should be able to lazy mount and unmount its items', async () => {
    const { container } = render(() => <ComponentUnderTest lazyMount unmountOnExit />)
    const select = new SelectModel({ element: container, label: 'Framework' })
    expect(screen.queryByTestId('positioner')).not.toBeInTheDocument()

    await select.clickTrigger()
    await select.seeContent()
    expect(screen.getByTestId('positioner')).toBeInTheDocument()

    await select.clickTrigger()
    await select.dontSeeContent()
    await waitFor(() => expect(screen.queryByTestId('positioner')).not.toBeInTheDocument())
  })
})

describe('Select / Field', () => {
  it('should describe the trigger with the helper and error text', async () => {
    render(() => <SelectWithField invalid />)
    await waitFor(() => expect(screen.getByRole('combobox')).toHaveAccessibleDescription('Additional Info Error Info'))
  })

  it('should set combobox as required', async () => {
    render(() => <SelectWithField required />)
    expect(screen.getAllByRole('combobox', { hidden: true })[1]).toBeRequired()
  })
  it('should set input as disabled', async () => {
    render(() => <SelectWithField disabled />)
    expect(screen.getByRole('combobox')).toBeDisabled()
  })
  it('should set input as readonly', async () => {
    render(() => <SelectWithField readOnly />)
    expect(screen.getByRole('combobox')).toHaveAttribute('data-readonly')
  })
  it('should display helper text', async () => {
    render(() => <SelectWithField />)
    expect(screen.getByText('Additional Info')).toBeInTheDocument()
  })
  it('should display error text when error is present', async () => {
    render(() => <SelectWithField invalid />)
    expect(screen.getByText('Error Info')).toBeInTheDocument()
  })
  it('should focus on input when label is clicked', async () => {
    const { container } = render(() => <SelectWithField />)
    const select = new SelectModel({ element: container, label: /label/i })

    await select.clickLabel()
    await select.seeTriggerIsFocused()
  })
  it('should not display error text when no error is present', async () => {
    render(() => <SelectWithField />)
    expect(screen.getByText('Error Info')).not.toBeVisible()
  })

  it('should render custom children in value text', async () => {
    const collection = createListCollection({ items: ['React', 'Solid'] })
    render(() => (
      <Select.Root collection={collection}>
        <Select.ValueText placeholder="Pick one">Custom</Select.ValueText>
      </Select.Root>
    ))
    expect(screen.getByText('Custom')).toBeInTheDocument()
  })
  it('should submit the value through hidden inputs', async () => {
    render(() => <SelectWithHiddenInput />)
    const form = () => new FormData(screen.getByTestId('form') as HTMLFormElement)

    expect(form().getAll('framework')).toEqual([''])

    await new SelectModel({ element: screen.getByTestId('form'), label: 'Framework' }).selectOption('Solid')
    await waitFor(() => expect(form().getAll('framework')).toEqual(['Solid']))
  })

  it('should submit one hidden input per value when multiple', async () => {
    render(() => <SelectWithHiddenInput multiple defaultValue={['React', 'Vue']} />)
    const form = new FormData(screen.getByTestId('form') as HTMLFormElement)

    expect(form.getAll('framework')).toEqual(['React', 'Vue'])
  })
})

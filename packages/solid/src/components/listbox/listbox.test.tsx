import { type CollectionItem, Listbox, createListCollection } from '@ark-ui/solid/listbox'
import { render, screen } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { For, createSignal, flush } from 'solid-js'
import { axe } from 'vitest-axe'

const ComponentUnderTest = (props: Omit<Listbox.RootProps<CollectionItem>, 'collection'>) => {
  const collection = createListCollection({
    items: [
      { label: 'React', value: 'react' },
      { label: 'Solid', value: 'solid' },
      { label: 'Svelte', value: 'svelte', disabled: true },
      { label: 'Vue', value: 'vue' },
    ],
  })

  return (
    <Listbox.Root collection={collection} {...props}>
      <Listbox.Label>
        Select your Framework: <Listbox.ValueText />
      </Listbox.Label>
      <Listbox.Content>
        <Listbox.List>
          <Listbox.ItemGroup>
            <Listbox.ItemGroupLabel>JS Frameworks</Listbox.ItemGroupLabel>
            <For each={collection.items} keyed={false}>
              {(item) => (
                <Listbox.Item item={item()}>
                  <Listbox.ItemText>{item().label}</Listbox.ItemText>
                  <Listbox.ItemIndicator />
                </Listbox.Item>
              )}
            </For>
          </Listbox.ItemGroup>
        </Listbox.List>
      </Listbox.Content>
    </Listbox.Root>
  )
}

describe('Listbox', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(() => <ComponentUnderTest />)
    const results = await axe(container)

    expect(results).toHaveNoViolations()
  })

  it('should render all available options', async () => {
    render(() => <ComponentUnderTest />)
    await screen.findByRole('option', { name: 'React' })
    await screen.findByRole('option', { name: 'Solid' })
    await screen.findByRole('option', { name: 'Vue' })
  })

  it('should render disabled items with appropriate attributes', async () => {
    render(() => <ComponentUnderTest />)

    const svelte = await screen.findByRole('option', { name: 'Svelte' })
    expect(svelte).toHaveAttribute('aria-disabled', 'true')
  })

  it('should invoke onValueChange callback when an option is selected', async () => {
    const onValueChange = vi.fn()
    render(() => <ComponentUnderTest onValueChange={onValueChange} />)

    await user.click(await screen.findByRole('option', { name: 'React' }))

    expect(onValueChange).toHaveBeenNthCalledWith(1, {
      items: [{ label: 'React', value: 'react' }],
      value: ['react'],
      reason: 'item-select',
    })
  })

  it('should invoke onSelect callback when an option is selected', async () => {
    const onSelect = vi.fn()
    render(() => <ComponentUnderTest onSelect={onSelect} />)

    await user.click(await screen.findByRole('option', { name: 'React' }))

    expect(onSelect).toHaveBeenCalledWith({ value: 'react' })
  })

  it('should mark the default selected option with aria-selected attribute', async () => {
    render(() => <ComponentUnderTest defaultValue={['react']} />)
    const option = await screen.findByRole('option', { name: 'React' })

    expect(option).toHaveAttribute('aria-selected', 'true')
  })

  it('should update ItemContext.selected after an option is selected', async () => {
    const collection = createListCollection({
      items: [
        { label: 'React', value: 'react' },
        { label: 'Solid', value: 'solid' },
      ],
    })

    render(() => (
      <Listbox.Root collection={collection}>
        <Listbox.Content>
          <For each={collection.items} keyed={false}>
            {(item) => (
              <Listbox.Item item={item()}>
                <Listbox.ItemText>{item().label}</Listbox.ItemText>
                <Listbox.ItemContext>
                  {(itemState) => (
                    <span data-testid={`${item().value}-selected`} aria-hidden="true">
                      {String(itemState().selected)}
                    </span>
                  )}
                </Listbox.ItemContext>
              </Listbox.Item>
            )}
          </For>
        </Listbox.Content>
      </Listbox.Root>
    ))

    expect(screen.getByTestId('react-selected')).toHaveTextContent('false')

    await user.click(await screen.findByRole('option', { name: 'React' }))

    expect(screen.getByTestId('react-selected')).toHaveTextContent('true')
    expect(screen.getByTestId('solid-selected')).toHaveTextContent('false')
  })

  it('should allow multiple selections when selectionMode is multiple', async () => {
    const onValueChange = vi.fn()
    render(() => <ComponentUnderTest defaultValue={['react']} onValueChange={onValueChange} selectionMode="multiple" />)

    await user.click(await screen.findByRole('option', { name: 'Solid' }))

    expect(onValueChange).toHaveBeenNthCalledWith(1, {
      items: [
        { label: 'React', value: 'react' },
        { label: 'Solid', value: 'solid' },
      ],
      value: ['react', 'solid'],
      reason: 'item-select',
    })
  })

  it('should update the value text placeholder', () => {
    const [placeholder, setPlaceholder] = createSignal('None')
    render(() => (
      <Listbox.Root collection={createListCollection<string>({ items: [] })}>
        <Listbox.ValueText placeholder={placeholder()} />
      </Listbox.Root>
    ))
    expect(screen.getByText('None')).toBeInTheDocument()
    setPlaceholder('Nothing selected')
    flush()
    expect(screen.getByText('Nothing selected')).toBeInTheDocument()
  })
})

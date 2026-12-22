import { Select, createListCollection, useListCollection } from '@ark-ui/solid/select'
import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { For, createSignal } from 'solid-js'

const items = ['React', 'Solid', 'Vue', 'Svelte']

const SelectAllUnderTest = (props: { multiple?: boolean }) => {
  const collection = createListCollection({ items })
  return (
    <Select.Root collection={collection} multiple={props.multiple ?? true} closeOnSelect={false}>
      <Select.Label>Framework</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Pick" />
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          <Select.List>
            <Select.SelectAll>All frameworks</Select.SelectAll>
            <For each={items} keyed={false}>
              {(item) => (
                <Select.Item item={item()}>
                  <Select.ItemText>{item()}</Select.ItemText>
                </Select.Item>
              )}
            </For>
          </Select.List>
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  )
}

const FilterUnderTest = () => {
  const [query, setQuery] = createSignal('')
  const { collection, filter } = useListCollection({
    initialItems: items,
    filter: (text, query) => text.toLowerCase().includes(query.toLowerCase()),
  })
  return (
    <Select.Root collection={collection()} popupType="dialog">
      <Select.Label>Framework</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Pick" />
        </Select.Trigger>
      </Select.Control>
      <Select.Positioner>
        <Select.Content>
          <Select.Input
            aria-label="Search"
            value={query()}
            onInput={(event) => {
              setQuery(event.currentTarget.value)
              filter(event.currentTarget.value)
            }}
          />
          <Select.List>
            <For each={collection().items} keyed={false}>
              {(item) => (
                <Select.Item item={item()}>
                  <Select.ItemText>{item()}</Select.ItemText>
                </Select.Item>
              )}
            </For>
          </Select.List>
          <Select.Empty>No results</Select.Empty>
        </Select.Content>
      </Select.Positioner>
    </Select.Root>
  )
}

describe('Select / SelectAll', () => {
  it('should select every item, then clear them', async () => {
    render(() => <SelectAllUnderTest />)
    await user.click(screen.getByRole('combobox'))
    const all = screen.getByRole('option', { name: 'All frameworks' })

    expect(all).toHaveAttribute('aria-checked', 'false')
    await user.click(all)
    await waitFor(() => expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('aria-selected', 'true'))
    expect(all).toHaveAttribute('aria-checked', 'true')
    expect(all).toHaveAttribute('data-state', 'checked')

    await user.click(all)
    await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'false'))
    expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('aria-selected', 'false')
  })

  it('should show a mixed state when some items are selected', async () => {
    render(() => <SelectAllUnderTest />)
    await user.click(screen.getByRole('combobox'))
    await user.click(screen.getByRole('option', { name: 'Solid' }))

    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'All frameworks' })).toHaveAttribute('aria-checked', 'mixed'),
    )
  })

  it('should be hidden when the select is single', async () => {
    render(() => <SelectAllUnderTest multiple={false} />)
    await user.click(screen.getByRole('combobox'))
    expect(screen.getByRole('option', { name: 'Vue' })).toBeVisible()
    expect(screen.getByText('All frameworks')).not.toBeVisible()
  })
})

describe('Select / Input and Empty', () => {
  it('should filter the items and show the empty message', async () => {
    render(() => <FilterUnderTest />)
    await user.click(screen.getByRole('combobox'))
    const input = screen.getByRole('searchbox')

    expect(screen.getByRole('status')).toBeEmptyDOMElement()
    await user.type(input, 'v')
    await waitFor(() => expect(screen.getAllByRole('option').map((el) => el.textContent)).toEqual(['Vue', 'Svelte']))

    await user.type(input, 'zz')
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
    expect(screen.getByRole('status')).toHaveTextContent('No results')
  })

  it('should select a filtered item with the keyboard', async () => {
    render(() => <FilterUnderTest />)
    await user.click(screen.getByRole('combobox'))
    await user.type(screen.getByRole('searchbox'), 'sv')
    await user.keyboard('[ArrowDown][Enter]')

    await waitFor(() => expect(screen.getByRole('combobox')).toHaveTextContent('Svelte'))
  })
})

import { Combobox, useListCollection } from '@ark-ui/solid/combobox'
import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'
import { For } from 'solid-js'

const ComponentUnderTest = () => {
  const { collection, filter } = useListCollection({
    initialItems: ['bug', 'docs', 'docs: examples', 'feature'],
    filter: (text, query) => text.includes(query),
  })
  return (
    <Combobox.Root
      collection={collection()}
      onInputValueChange={(details) => filter(details.inputValue)}
      closeOnSelect={false}
      multiple
    >
      <Combobox.Label>Labels</Combobox.Label>
      <Combobox.Control>
        <Combobox.Input />
      </Combobox.Control>
      <Combobox.Positioner>
        <Combobox.Content>
          <Combobox.List>
            <Combobox.SelectAll>All labels</Combobox.SelectAll>
            <For each={collection().items} keyed={false}>
              {(item) => (
                <Combobox.Item item={item()}>
                  <Combobox.ItemText>{item()}</Combobox.ItemText>
                </Combobox.Item>
              )}
            </For>
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Positioner>
      <Combobox.Context>
        {(combobox) => <output data-testid="value">{combobox().value.join(',')}</output>}
      </Combobox.Context>
    </Combobox.Root>
  )
}

describe('Combobox / SelectAll', () => {
  it('should select only the items that match the filter', async () => {
    render(() => <ComponentUnderTest />)
    await user.type(screen.getByRole('combobox'), 'docs')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(3))

    await user.click(screen.getByRole('option', { name: 'All labels' }))
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('docs,docs: examples'))
  })

  it('should select the highlighted select-all option with Enter', async () => {
    render(() => <ComponentUnderTest />)
    await user.click(screen.getByRole('combobox'))
    await user.keyboard('[ArrowDown]')
    await waitFor(() => expect(screen.getByRole('option', { name: 'All labels' })).toHaveAttribute('data-highlighted'))

    await user.keyboard('[Enter]')
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('bug,docs,docs: examples,feature'))
  })
})

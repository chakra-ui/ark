import { CascadeSelect, createCascadeCollection } from '@ark-ui/solid/cascade-select'
import { render, screen, waitFor } from '@solidjs/testing-library'
import user from '@testing-library/user-event'

const collection = createCascadeCollection({
  rootNode: { value: 'root', label: 'Root', children: [{ value: 'apple', label: 'Apple' }] },
})

const ComponentUnderTest = () => (
  <CascadeSelect.Root collection={collection}>
    <CascadeSelect.Trigger
      render={(props, state) => (
        <button type="button" {...props()}>
          {state().open ? 'Open' : 'Closed'}
        </button>
      )}
    />
    <CascadeSelect.Positioner>
      <CascadeSelect.Content>
        <CascadeSelect.List item={collection.rootNode} indexPath={[]} value={[]}>
          <CascadeSelect.Item
            item={collection.rootNode.children[0]}
            indexPath={[0]}
            value={['apple']}
            render={(props, state) => <div {...props()}>{state().selected ? 'Apple (selected)' : 'Apple'}</div>}
          />
        </CascadeSelect.List>
      </CascadeSelect.Content>
    </CascadeSelect.Positioner>
  </CascadeSelect.Root>
)

describe('CascadeSelect / render state', () => {
  it('should forward the part state to the render function', async () => {
    render(() => <ComponentUnderTest />)

    const trigger = screen.getByRole('combobox')
    expect(trigger).toHaveTextContent('Closed')

    await user.click(trigger)
    await waitFor(() => expect(trigger).toHaveTextContent('Open'))

    await user.click(screen.getByText('Apple'))
    await user.click(trigger)
    await waitFor(() => expect(screen.getByText('Apple (selected)')).toBeInTheDocument())
  })
})

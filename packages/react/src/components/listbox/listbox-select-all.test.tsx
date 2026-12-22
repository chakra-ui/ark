import { Listbox, createListCollection } from '@ark-ui/react/listbox'
import { render, screen, waitFor } from '@testing-library/react'
import user from '@testing-library/user-event'

const collection = createListCollection({ items: ['Name', 'Email', 'Role'] })

const ComponentUnderTest = () => (
  <Listbox.Root collection={collection} selectionMode="multiple" defaultValue={['Email']}>
    <Listbox.Label>Columns</Listbox.Label>
    <Listbox.Content>
      <Listbox.List>
        <Listbox.SelectAll>All columns</Listbox.SelectAll>
        {collection.items.map((item) => (
          <Listbox.Item key={item} item={item}>
            <Listbox.ItemText>{item}</Listbox.ItemText>
          </Listbox.Item>
        ))}
      </Listbox.List>
    </Listbox.Content>
  </Listbox.Root>
)

describe('Listbox / SelectAll', () => {
  it('should toggle every item and reflect a mixed state', async () => {
    render(<ComponentUnderTest />)
    const all = screen.getByRole('option', { name: 'All columns' })

    expect(all).toHaveAttribute('aria-checked', 'mixed')
    await user.click(all)
    await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'true'))
    expect(screen.getByRole('option', { name: 'Name' })).toHaveAttribute('aria-selected', 'true')

    await user.keyboard('[Space]')
    await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'false'))
    expect(screen.getByRole('option', { name: 'Email' })).toHaveAttribute('aria-selected', 'false')
  })
})

import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import DateInputWithFieldItem from './date-input-field-item.test.svelte'
import ComponentUnderTest from './date-input-field.test.svelte'

describe('Date Input / Field', () => {
  it('should name both range groups with the field label', async () => {
    render(ComponentUnderTest)
    await waitFor(() => expect(screen.getAllByRole('group', { name: 'Trip dates' })).toHaveLength(2))
  })

  it('should describe both range groups with the helper and error text', async () => {
    render(ComponentUnderTest, { props: { invalid: true } })
    await waitFor(() => {
      for (const group of screen.getAllByRole('group', { name: 'Trip dates' })) {
        expect(group).toHaveAccessibleDescription('Additional Info Error Info')
      }
    })
  })

  it('should mark both groups as invalid', async () => {
    render(ComponentUnderTest, { props: { invalid: true } })
    for (const group of await screen.findAllByRole('group', { name: 'Trip dates' })) {
      expect(group).toHaveAttribute('data-invalid')
    }
  })

  it('should disable both groups', async () => {
    render(ComponentUnderTest, { props: { disabled: true } })
    for (const group of await screen.findAllByRole('group', { name: 'Trip dates' })) {
      expect(group).toHaveAttribute('data-disabled')
    }
  })

  it('should set the hidden inputs as required', async () => {
    const { container } = render(ComponentUnderTest, { props: { required: true } })
    await waitFor(() => {
      const inputs = container.querySelectorAll('input[aria-hidden="true"]')
      expect(inputs).toHaveLength(2)
      for (const input of inputs) expect(input).toBeRequired()
    })
  })
  it('should keep its own label inside a Field.Item without one', async () => {
    render(DateInputWithFieldItem)
    await waitFor(() => expect(screen.getByRole('group', { name: 'Departure' })).toBeInTheDocument())
  })
})

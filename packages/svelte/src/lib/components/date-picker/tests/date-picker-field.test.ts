import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import WithFieldItem from './date-picker-field-item.test.svelte'
import ComponentUnderTest from './date-picker-field.test.svelte'

describe('Date Picker / Field', () => {
  it('should name both range inputs with the field label', async () => {
    render(ComponentUnderTest)
    await waitFor(() => expect(screen.getAllByRole('textbox', { name: 'Trip dates' })).toHaveLength(2))
  })

  it('should describe both range inputs with the helper and error text', async () => {
    render(ComponentUnderTest, { props: { invalid: true } })
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) {
        expect(input).toHaveAccessibleDescription('Additional Info Error Info')
      }
    })
  })

  it('should mark both inputs as invalid', async () => {
    render(ComponentUnderTest, { props: { invalid: true } })
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) expect(input).toHaveAttribute('aria-invalid', 'true')
    })
  })

  it('should disable both inputs', async () => {
    render(ComponentUnderTest, { props: { disabled: true } })
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) expect(input).toBeDisabled()
    })
  })

  it('should set both inputs as required', async () => {
    render(ComponentUnderTest, { props: { required: true } })
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) expect(input).toBeRequired()
    })
  })

  it('should set both inputs as readonly', async () => {
    render(ComponentUnderTest, { props: { readOnly: true } })
    await waitFor(() => {
      for (const input of screen.getAllByRole('textbox')) expect(input).toHaveAttribute('readonly')
    })
  })
  it('should name an input inside Field.Item with the item label', async () => {
    render(WithFieldItem)
    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Departure' })).toBeInTheDocument())
  })
})

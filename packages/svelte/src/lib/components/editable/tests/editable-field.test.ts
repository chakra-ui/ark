import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './editable-field.test.svelte'

describe('Editable / Field', () => {
  it('should describe the input with the helper and error text', async () => {
    render(ComponentUnderTest)
    await waitFor(async () =>
      expect(await screen.findByRole('textbox')).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })

  it('should label the input and mark it invalid', async () => {
    render(ComponentUnderTest)
    const input = await screen.findByRole('textbox', { name: 'Label' })
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })
})

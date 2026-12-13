import { render, screen, waitFor } from '@testing-library/svelte'
import { EditableModel } from '@zag-js/testing/vitest'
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
    const { container } = render(ComponentUnderTest)
    await new EditableModel({ element: container }).seeInputLabel('Label')
    const input = await screen.findByRole('textbox', { name: 'Label' })
    expect(input).toHaveAttribute('aria-invalid', 'true')
  })
})

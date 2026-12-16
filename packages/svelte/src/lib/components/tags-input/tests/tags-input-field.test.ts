import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import ComponentUnderTest from './tags-input-field.test.svelte'

describe('TagsInput / Field', () => {
  it('should describe the input with the helper and error text', async () => {
    render(ComponentUnderTest)
    await waitFor(async () =>
      expect(await screen.findByRole('textbox')).toHaveAccessibleDescription('Additional Info Error Info'),
    )
  })

  it('should describe the hidden input with the helper and error text', async () => {
    const { container } = render(ComponentUnderTest)
    await waitFor(() => {
      const ids = container.querySelector('input[hidden]')?.getAttribute('aria-describedby')?.split(' ')
      expect(ids?.length).toBeGreaterThan(0)
      expect(ids?.map((id) => document.getElementById(id)?.textContent).join(' ')).toBe('Additional Info Error Info')
    })
  })
})

import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import user from '@testing-library/user-event'
import ComponentUnderTest from './listbox-select-all.test.svelte'

describe('Listbox / SelectAll', () => {
  it('should toggle every item and reflect a mixed state', async () => {
    render(ComponentUnderTest)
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

import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import user from '@testing-library/user-event'
import ComponentUnderTest from './combobox-select-all.test.svelte'

describe('Combobox / SelectAll', () => {
  it('should select only the items that match the filter', async () => {
    render(ComponentUnderTest)
    await user.type(screen.getByRole('combobox'), 'docs')
    await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(3))

    await user.click(screen.getByRole('option', { name: 'All labels' }))
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('docs,docs: examples'))
  })

  it('should select the highlighted select-all option with Enter', async () => {
    render(ComponentUnderTest)
    await user.click(screen.getByRole('combobox'))
    await user.keyboard('[ArrowDown]')
    await waitFor(() => expect(screen.getByRole('option', { name: 'All labels' })).toHaveAttribute('data-highlighted'))

    await user.keyboard('[Enter]')
    await waitFor(() => expect(screen.getByTestId('value')).toHaveTextContent('bug,docs,docs: examples,feature'))
  })
})

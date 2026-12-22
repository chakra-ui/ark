import { render, screen, waitFor } from '@testing-library/svelte'
import { describe, expect, it } from 'vitest'
import user from '@testing-library/user-event'
import SelectAllUnderTest from './select-all.test.svelte'
import FilterUnderTest from './select-filter.test.svelte'

describe('Select / SelectAll', () => {
  it('should select every item, then clear them', async () => {
    render(SelectAllUnderTest)
    await user.click(screen.getByRole('combobox'))
    const all = screen.getByRole('option', { name: 'All frameworks' })

    expect(all).toHaveAttribute('aria-checked', 'false')
    await user.click(all)
    await waitFor(() => expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('aria-selected', 'true'))
    expect(all).toHaveAttribute('aria-checked', 'true')
    expect(all).toHaveAttribute('data-state', 'checked')

    await user.click(all)
    await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'false'))
    expect(screen.getByRole('option', { name: 'Vue' })).toHaveAttribute('aria-selected', 'false')
  })

  it('should show a mixed state when some items are selected', async () => {
    render(SelectAllUnderTest)
    await user.click(screen.getByRole('combobox'))
    await user.click(screen.getByRole('option', { name: 'Solid' }))

    await waitFor(() =>
      expect(screen.getByRole('option', { name: 'All frameworks' })).toHaveAttribute('aria-checked', 'mixed'),
    )
  })

  it('should be hidden when the select is single', async () => {
    render(SelectAllUnderTest, { props: { multiple: false } })
    await user.click(screen.getByRole('combobox'))
    expect(screen.getByRole('option', { name: 'Vue' })).toBeVisible()
    expect(screen.getByText('All frameworks')).not.toBeVisible()
  })
})

describe('Select / Input and Empty', () => {
  it('should filter the items and show the empty message', async () => {
    render(FilterUnderTest)
    await user.click(screen.getByRole('combobox'))
    const input = screen.getByRole('searchbox')

    expect(screen.getByRole('status').textContent).toBe('')
    await user.type(input, 'v')
    await waitFor(() => expect(screen.getAllByRole('option').map((el) => el.textContent)).toEqual(['Vue', 'Svelte']))

    await user.type(input, 'zz')
    await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
    expect(screen.getByRole('status')).toHaveTextContent('No results')
  })

  it('should select a filtered item with the keyboard', async () => {
    render(FilterUnderTest)
    await user.click(screen.getByRole('combobox'))
    await user.type(screen.getByRole('searchbox'), 'sv')
    await user.keyboard('[ArrowDown][Enter]')

    await waitFor(() => expect(screen.getByRole('combobox')).toHaveTextContent('Svelte'))
  })
})

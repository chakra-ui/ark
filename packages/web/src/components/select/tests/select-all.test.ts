import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Filter } from '../examples/filter.js'
import { mount as SelectAll } from '../examples/select-all.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()
const all = () => screen.getByRole('option', { name: /All regions/ })
const empty = () => document.querySelector('ark-select-empty')!

test('select all picks every region, then clears them', async () => {
  mount(SelectAll)
  await user.click(await screen.findByRole('combobox'))

  await waitFor(() => expect(all()).toHaveAttribute('aria-checked', 'mixed'))
  await user.click(all())
  await waitFor(() => expect(all()).toHaveAttribute('aria-checked', 'true'))
  expect(screen.getByRole('option', { name: 'Europe (Ireland)' })).toHaveAttribute('aria-selected', 'true')
  expect(screen.getByRole('combobox')).toHaveTextContent('All regions')

  await user.click(all())
  await waitFor(() => expect(all()).toHaveAttribute('aria-checked', 'false'))
  expect(screen.getByRole('combobox')).toHaveTextContent('0 regions')
})

test('the filter input narrows the list and the empty part shows when nothing matches', async () => {
  mount(Filter)
  await user.click(await screen.findByRole('combobox'))
  const input = screen.getByRole('searchbox')

  await waitFor(() => expect(screen.getAllByRole('option')).toHaveLength(14))
  expect(empty()).not.toBeVisible()

  await user.type(input, 'lag')
  await waitFor(() =>
    expect(
      screen.getAllByRole('option').map((el) => el.querySelector('ark-select-item-text')?.textContent?.trim()),
    ).toEqual(['Lagos (GMT+1)']),
  )
  await user.keyboard('[ArrowDown][Enter]')
  await waitFor(() => expect(screen.getByRole('combobox')).toHaveTextContent('Lagos'))

  await user.click(screen.getByRole('combobox'))
  await user.type(screen.getByRole('searchbox'), 'zzz')
  await waitFor(() => expect(screen.queryAllByRole('option')).toHaveLength(0))
  expect(empty()).toHaveAttribute('role', 'status')
  expect(empty()).toBeVisible()
  expect(empty()).toHaveTextContent('No cities match “zzz”')
})

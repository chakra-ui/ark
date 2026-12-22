import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as SelectAll } from '../examples/select-all.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

test('select all toggles every column and shows a mixed state', async () => {
  mount(SelectAll)
  const all = await screen.findByRole('option', { name: /All columns/ })

  await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'mixed'))
  expect(all).toHaveTextContent('3 of 6')

  await user.click(all)
  await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'true'))
  expect(all).toHaveTextContent('6 of 6')

  await user.keyboard('[Space]')
  await waitFor(() => expect(all).toHaveAttribute('aria-checked', 'false'))
  expect(screen.getByRole('option', { name: 'Name' })).toHaveAttribute('aria-selected', 'false')
})

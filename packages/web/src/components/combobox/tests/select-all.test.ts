import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as SelectAll } from '../examples/select-all.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()
const selected = () => screen.getAllByRole('option', { selected: true }).map((el) => el.textContent?.trim())

test('select all picks only the labels that match the filter', async () => {
  mount(SelectAll)
  await user.type(await screen.findByRole('combobox'), 'docs')
  await waitFor(() => expect(screen.getByRole('option', { name: /All matching labels/ })).toBeVisible())

  await user.click(screen.getByRole('option', { name: /All matching labels/ }))
  await user.clear(screen.getByRole('combobox'))
  await waitFor(() => expect(selected()).toEqual(['docs', 'docs: examples']))
})

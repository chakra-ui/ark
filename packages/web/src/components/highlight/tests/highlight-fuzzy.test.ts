import { waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Fuzzy } from '../examples/fuzzy.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const marked = (branch: string) => {
  const row = Array.from(document.querySelectorAll('ark-highlight-fuzzy')).find((el) => el.textContent === branch)!
  return Array.from(row.querySelectorAll('mark'), (mark) => mark.textContent)
}

test('marks the letters a fuzzy query matched and leaves other rows unmarked', async () => {
  mount(Fuzzy)

  await waitFor(() => expect(marked('fix/login-redirect')).toEqual(['f', 'x', 'l', 'g']))
  expect(marked('main')).toEqual([])
})

test('ignores case and updates when the query changes', async () => {
  mount(Fuzzy)
  const input = document.querySelector('input')!

  await user.clear(input)
  await user.type(input, 'FDM')

  await waitFor(() => expect(marked('feat/dark-mode-toggle')).toEqual(['f', 'd', 'm']))
  expect(marked('fix/login-redirect')).toEqual([])
})

test('the query property accepts words matched one by one', async () => {
  mount(Fuzzy)

  const el = document.createElement('ark-highlight-fuzzy')
  el.text = 'pages/Settings.tsx'
  el.query = ['pg', 'set']
  document.body.append(el)

  await waitFor(() => expect(Array.from(el.querySelectorAll('mark'), (mark) => mark.textContent)).toContain('Set'))
})

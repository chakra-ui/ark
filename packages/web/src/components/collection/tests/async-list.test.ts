import { waitFor } from '@testing-library/dom'

import { createAsyncList } from '../../../utils/async-list.js'

test('setProps reloads the list when its dependencies change', async () => {
  let department = 'all'
  const load = vi.fn(async () => ({ items: [department] }))
  const list = createAsyncList<string>({ load, initialItems: ['all'], dependencies: [department] })
  expect(list.items).toEqual(['all'])
  const calls = load.mock.calls.length

  department = 'sales'
  list.setProps({ dependencies: [department] })

  await waitFor(() => expect(list.items).toEqual(['sales']))
  expect(load.mock.calls.length).toBe(calls + 1)

  list.setProps({ dependencies: [department] })
  await new Promise((resolve) => setTimeout(resolve, 20))
  expect(load.mock.calls.length).toBe(calls + 1)
  list.destroy()
})

test('the dependencies example reloads when a department is picked', async () => {
  const { mount: Dependencies } = await import('../examples/async-list/dependencies.js')
  const { mount } = await import('../../../test-utils.js')
  mount(Dependencies)
  const select = document.querySelector<HTMLSelectElement>('[data-department]')!
  const meta = () => Array.from(document.querySelectorAll('[class*="ItemMeta"]'), (el) => el.textContent)

  select.value = 'Sales'
  select.dispatchEvent(new Event('change'))

  await waitFor(() => expect(meta().length).toBeGreaterThan(0))
  await waitFor(() => expect(meta().every((text) => text?.startsWith('Sales'))).toBe(true))
  expect(document.body).toHaveTextContent(`Found ${meta().length} users`)
})

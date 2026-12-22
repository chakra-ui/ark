import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as PersistLayout } from '../examples/persist-layout.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const separator = (value: string) =>
  document.querySelector<HTMLElement>(`ark-splitter-resize-trigger[value="${value}"]`)!

const render = () =>
  mount((container) => {
    PersistLayout(container)
    for (const el of container.querySelectorAll('ark-splitter-panel')) {
      el.getBoundingClientRect = () => new DOMRect(0, 0, 400, 400)
    }
  })

const saved = () => JSON.parse(localStorage.getItem('ark-demo:mail-layout') ?? 'null')

beforeEach(() => localStorage.clear())

test('a resized layout is saved and used the next time the splitter mounts', async () => {
  render()
  await waitFor(() => expect(separator('folders:messages')).toHaveAttribute('aria-valuenow', '20'))

  separator('folders:messages').focus()
  await user.keyboard('{ArrowRight}{ArrowRight}')
  await waitFor(() => expect(saved()).toEqual([22, 33, 45]))

  document.body.innerHTML = ''
  render()
  await waitFor(() => expect(separator('folders:messages')).toHaveAttribute('aria-valuenow', '22'))
})

test('reset restores the default layout and clears the saved one', async () => {
  localStorage.setItem('ark-demo:mail-layout', JSON.stringify([30, 30, 40]))
  render()
  await waitFor(() => expect(separator('folders:messages')).toHaveAttribute('aria-valuenow', '30'))

  await user.click(screen.getByRole('button', { name: 'Reset layout' }))
  await waitFor(() => expect(separator('folders:messages')).toHaveAttribute('aria-valuenow', '20'))
  await new Promise((resolve) => setTimeout(resolve, 20))
  expect(localStorage.getItem('ark-demo:mail-layout')).toBeNull()
})

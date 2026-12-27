import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Basic } from '../examples/basic.js'
import { mount } from '../../../test-utils.js'

const options = () => screen.queryAllByRole('option')
const highlighted = () => options().findIndex((option) => option.hasAttribute('data-highlighted'))

const hoverSecond = async () => {
  options()[1].dispatchEvent(new PointerEvent('pointermove', { bubbles: true, pointerType: 'mouse' }))
  await new Promise((resolve) => setTimeout(resolve, 50))
}

test('highlight-on-hover decides whether the pointer moves the highlight', async () => {
  mount(Basic)
  const listbox = document.querySelector('ark-listbox')!
  listbox.setAttribute('highlight-on-hover', 'false')
  await waitFor(() => expect(options().length).toBeGreaterThan(1))
  await userEvent.tab()
  await waitFor(() => expect(highlighted()).toBe(0))

  await hoverSecond()
  expect(highlighted()).toBe(0)

  listbox.removeAttribute('highlight-on-hover')
  await hoverSecond()
  expect(highlighted()).toBe(1)
})

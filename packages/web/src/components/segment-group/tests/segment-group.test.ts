import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'

import { mount as Controlled } from '../examples/controlled.js'
import { mount as Disabled } from '../examples/disabled.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const item = (name: string) => screen.getByRole('radio', { name })

const checkedItem = () => document.querySelector('button[aria-checked=true]')

test('items render as radio buttons in a horizontal group', async () => {
  mount(Controlled)
  await waitFor(() => expect(screen.getAllByRole('radio')).toHaveLength(4))

  expect(item('Solid').tagName).toBe('BUTTON')
  expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-orientation', 'horizontal')
})

test('clicking an item selects it and reports the change', async () => {
  mount(Controlled)
  const group = document.querySelector('ark-segment-group')!
  await waitFor(() => expect(screen.getAllByRole('radio')).toHaveLength(4))

  await user.click(item('Solid'))

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('value: Solid'))
  expect(group).toHaveAttribute('value', 'Solid')
  await waitFor(() => expect(item('Solid')).toHaveAttribute('aria-checked', 'true'))
  expect(checkedItem()).toHaveTextContent('Solid')
})

test('the value submits through one hidden input', async () => {
  const form = document.createElement('form')
  const root = mount(Controlled)
  form.append(root)
  document.body.append(form)
  await waitFor(() => expect(form.querySelector('input[name=framework]')).not.toBeNull())

  expect(form.querySelectorAll('input')).toHaveLength(1)
  expect(new FormData(form).get('framework')).toBe('')

  await user.click(item('Vue'))

  await waitFor(() => expect(new FormData(form).get('framework')).toBe('Vue'))
  form.remove()
})

test('arrow keys, Home and End move the selection and skip disabled items', async () => {
  mount(Disabled)
  await waitFor(() => expect(checkedItem()).toHaveTextContent('React'))
  item('React').focus()

  await user.keyboard('{ArrowRight}')

  await waitFor(() => expect(checkedItem()).toHaveTextContent('Solid'))

  await user.keyboard('{ArrowRight}')

  await waitFor(() => expect(checkedItem()).toHaveTextContent('Vue'))

  await user.keyboard('{ArrowLeft}')

  await waitFor(() => expect(checkedItem()).toHaveTextContent('Solid'))

  await user.keyboard('{End}')

  await waitFor(() => expect(checkedItem()).toHaveTextContent('Vue'))

  await user.keyboard('{Home}')

  await waitFor(() => expect(checkedItem()).toHaveTextContent('React'))
})

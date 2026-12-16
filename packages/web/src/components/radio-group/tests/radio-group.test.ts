import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { RadioGroupModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Disabled } from '../examples/disabled.js'
import { mount as Orientation } from '../examples/orientation.js'
import { mount as WithFieldset } from '../examples/with-fieldset.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const radio = (name: string) => screen.getByRole('radio', { name })

const group = () => document.querySelector('ark-radio-group')!

const item = (value: string) => document.querySelector(`ark-radio-group-item[value=${value}] label`)!

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

test('the group is labelled and starts with the default value checked', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Basic) })

  await radioGroup.seeItemIsChecked('React')
  await radioGroup.seeIsLabelled()
  expect(screen.getByRole('radiogroup', { name: 'Framework' })).toBe(group())
  expect(group()).toHaveAttribute('aria-orientation', 'vertical')
  await radioGroup.dontSeeItemIsChecked('Solid')
})

test('clicking an item checks it and unchecks the previous one', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Basic) })
  await radioGroup.seeItemIsChecked('React')

  await radioGroup.clickItem('Vue')

  await radioGroup.seeItemIsChecked('Vue')
  await radioGroup.dontSeeItemIsChecked('React')
})

test('Space checks the focused item', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Basic), interactionType: 'keyboard' })
  await radioGroup.seeItemIsChecked('React')

  await radioGroup.clickItem('Solid')

  await radioGroup.seeItemIsFocused('Solid')
  await radioGroup.seeItemIsChecked('Solid')
  await radioGroup.dontSeeItemIsChecked('React')
})

test('clicking the group label focuses the checked radio', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Basic) })
  await radioGroup.seeItemIsChecked('React')

  await user.click(screen.getByText('Framework'))

  await radioGroup.seeItemIsFocused('React')
})

test('arrow keys move the selection and skip a disabled item', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Disabled) })
  await radioGroup.seeItemIsDisabled('Solid')
  await radioGroup.pressKey('Tab')
  await radioGroup.seeItemIsFocused('React')

  await user.keyboard('{ArrowDown}')

  await radioGroup.seeItemIsChecked('Vue')
  await radioGroup.seeItemIsFocused('Vue')

  await user.keyboard('{ArrowUp}')

  await radioGroup.seeItemIsChecked('React')
})

test('a disabled item cannot be checked', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Disabled) })
  await radioGroup.seeItemIsDisabled('Solid')
  expect(item('Solid')).toHaveAttribute('data-disabled', '')

  await radioGroup.clickItem('Solid')
  await settle()

  await radioGroup.dontSeeItemIsChecked('Solid')
  await radioGroup.seeItemIsChecked('React')
})

test('disabled and readonly set on the group after mount stop changes', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Basic) })
  await radioGroup.seeItemIsChecked('React')

  group().setAttribute('readonly', '')
  await waitFor(() => expect(group()).toHaveAttribute('aria-readonly', 'true'))

  await radioGroup.clickItem('Solid')
  await settle()
  await radioGroup.dontSeeItemIsChecked('Solid')
  // happy-dom doesn't restore the previous radio when the click is prevented, so only the state is checked here
  expect(item('React')).toHaveAttribute('data-state', 'checked')

  group().removeAttribute('readonly')
  group().setAttribute('disabled', '')

  await waitFor(() => expect(group()).toHaveAttribute('aria-disabled', 'true'))
  for (const name of ['React', 'Solid', 'Vue']) await radioGroup.seeItemIsDisabled(name)
})

test('a controlled group reports the change through valuechange and follows its value attribute', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(Controlled) })
  await waitFor(() => expect(document.querySelectorAll('input[type=radio]')).toHaveLength(3))
  expect(document.querySelector('input:checked')).toBeNull()

  await radioGroup.clickItem('Solid')

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('value: Solid'))
  await radioGroup.seeItemIsChecked('Solid')

  group().setAttribute('value', 'Vue')

  await radioGroup.seeItemIsChecked('Vue')
  await radioGroup.dontSeeItemIsChecked('Solid')

  group().setAttribute('value', '')

  await radioGroup.dontSeeItemIsChecked('Vue')
})

test('orientation and an inherited rtl direction reach the group and its items', async () => {
  mount((root) => {
    root.dir = 'rtl'
    Orientation(root)
  })

  await waitFor(() => expect(group()).toHaveAttribute('dir', 'rtl'))
  expect(group()).toHaveAttribute('aria-orientation', 'horizontal')
  expect(item('React')).toHaveAttribute('dir', 'rtl')
  expect(item('React')).toHaveAttribute('data-orientation', 'horizontal')
})

test('a radio group inside a fieldset is selectable and disabled with the fieldset', async () => {
  const radioGroup = new RadioGroupModel({ element: mount(WithFieldset) })
  expect(await screen.findByRole('group', { name: 'Select a framework' })).toBeVisible()
  await waitFor(() => expect(document.querySelectorAll('input[type=radio]')).toHaveLength(3))

  await radioGroup.clickItem('Solid')

  await radioGroup.seeItemIsChecked('Solid')

  document.querySelector('ark-fieldset')!.setAttribute('disabled', '')

  await waitFor(() => expect(document.querySelector('fieldset')).toHaveAttribute('disabled'))
  for (const name of ['React', 'Solid', 'Vue']) expect(radio(name)).toBeDisabled()
})

test('a radio group in a fieldset is named by the legend and takes its invalid and disabled state', async () => {
  mount(WithFieldset)
  const fieldset = document.querySelector('ark-fieldset')!
  await fieldset.ready
  const current = group()
  const parent = current.parentElement!
  current.remove()
  parent.append(current)
  await current.ready

  await waitFor(() => expect(screen.getByRole('radiogroup', { name: 'Select a framework' })).toBe(group()))

  fieldset.setAttribute('invalid', '')
  await waitFor(() => expect(group()).toHaveAttribute('data-invalid', ''))

  fieldset.setAttribute('disabled', '')
  await waitFor(() => expect(group()).toHaveAttribute('data-disabled', ''))
})

import { screen, waitFor } from '@testing-library/dom'
import { SwitchModel } from '@zag-js/testing/vitest'

import '@ark-ui/web/field'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Disabled } from '../examples/disabled.js'
import { mount as InitialChecked } from '../examples/initial-checked.js'
import { mount as WithField } from '../examples/with-field.js'
import { mount } from '../../../test-utils.js'

const input = () => document.querySelector<HTMLInputElement>('input[type=checkbox]')!

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

test('clicking the label toggles the switch', async () => {
  const switchModel = new SwitchModel({ element: mount(Basic) })
  await switchModel.dontSeeIsChecked()

  await switchModel.clickLabel()

  await switchModel.seeIsChecked()
  expect(document.querySelector('ark-switch-control')).toHaveAttribute('data-state', 'checked')

  await switchModel.clickLabel()

  await switchModel.dontSeeIsChecked()
})

test('Space toggles the focused switch', async () => {
  const switchModel = new SwitchModel({ element: mount(Basic) })
  await switchModel.dontSeeIsChecked()
  await switchModel.pressKey('Tab')
  await switchModel.seeIsFocused()

  await switchModel.pressKey(' ')

  await switchModel.seeIsChecked()
})

test('default-checked starts the switch on', async () => {
  const switchModel = new SwitchModel({ element: mount(InitialChecked) })

  await switchModel.seeIsChecked()
})

test('a disabled switch disables its input and ignores clicks', async () => {
  const switchModel = new SwitchModel({ element: mount(Disabled) })
  await switchModel.seeIsDisabled()
  const changed = vi.fn()
  document.querySelector('ark-switch')!.addEventListener('checkedchange', changed)

  await switchModel.clickLabel({ force: true })
  await settle()

  await switchModel.dontSeeIsChecked()
  expect(changed).not.toHaveBeenCalled()
})

test('a controlled switch reports changes through checkedchange', async () => {
  const switchModel = new SwitchModel({ element: mount(Controlled) })
  const root = document.querySelector('ark-switch')!
  await switchModel.dontSeeIsChecked()

  await switchModel.clickLabel()

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('checked: true'))
  await switchModel.seeIsChecked()

  root.setAttribute('checked', 'false')

  await switchModel.dontSeeIsChecked()
  expect(document.querySelector('ark-switch-control')).toHaveAttribute('data-state', 'unchecked')
})

test('a field describes the switch with its helper text and hides the error text while valid', async () => {
  mount(WithField)
  await waitFor(() => expect(input()).toHaveAccessibleDescription('Additional Info'))

  expect(screen.queryByText('Error Info')).not.toBeVisible()
})

test('an invalid required field marks the switch and shows the error text', async () => {
  mount(WithField)
  const field = document.querySelector('ark-field')!
  field.setAttribute('invalid', '')
  field.setAttribute('required', '')

  await waitFor(() => expect(input()).toBeInvalid())
  expect(input()).toBeRequired()
  expect(screen.getByText('Error Info')).toBeVisible()
  await waitFor(() => expect(input()).toHaveAccessibleDescription('Additional Info Error Info'))
})

test('a disabled field disables the switch', async () => {
  const switchModel = new SwitchModel({ element: mount(WithField) })
  document.querySelector('ark-field')!.setAttribute('disabled', '')

  await switchModel.seeIsDisabled()
})

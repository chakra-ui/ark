import { screen, waitFor } from '@testing-library/dom'
import { TabsModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as DisabledTab } from '../examples/disabled-tab.js'
import { mount as LazyMount } from '../examples/lazy-mount.js'
import { mount as ManualActivation } from '../examples/manual-activation.js'
import { mount } from '../../../test-utils.js'

const tab = (name: string) => screen.getByRole('tab', { name })

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

const account = /Make changes to your account/
const password = /Change your password/

test('clicking a tab selects it and shows its content', async () => {
  const tabs = new TabsModel({ element: mount(Basic) })
  await tabs.seeTriggerIsSelected('Account')
  await tabs.seeContent('Account')
  await tabs.dontSeeContent('Password')

  await tabs.clickTrigger('Password')

  await tabs.seeTriggerIsSelected('Password')
  await tabs.dontSeeTriggerIsSelected('Account')
  await tabs.seeContent('Password')
  await tabs.dontSeeContent('Account')
})

test('arrow keys select the next tab and wrap around by default', async () => {
  const tabs = new TabsModel({ element: mount(Basic) })
  await tabs.seeTriggerIsSelected('Account')
  await tabs.pressKey('Tab')
  await tabs.seeTriggerIsFocused('Account')

  await tabs.pressKey('ArrowRight')
  await tabs.seeTriggerIsSelected('Password')

  await tabs.pressKey('End')
  await tabs.seeTriggerIsFocused('Billing')

  await tabs.pressKey('ArrowRight')
  await tabs.seeTriggerIsFocused('Account')
  await tabs.seeTriggerIsSelected('Account')
})

test('arrow keys follow the reading direction in rtl', async () => {
  const tabs = new TabsModel({
    element: mount((root) => {
      root.dir = 'rtl'
      Basic(root)
    }),
  })
  await tabs.seeTriggerIsSelected('Account')
  await tabs.pressKey('Tab')

  await tabs.pressKey('ArrowLeft')

  await tabs.seeTriggerIsSelected('Password')
})

test('focus stops at the last tab when loop-focus is false', async () => {
  const tabs = new TabsModel({ element: mount(Basic) })
  document.querySelector('ark-tabs')!.setAttribute('loop-focus', 'false')
  await tabs.seeTriggerIsSelected('Account')
  await tabs.pressKey('Tab')

  await tabs.pressKey('End')
  await tabs.seeTriggerIsFocused('Billing')

  await tabs.pressKey('ArrowRight')
  await settle()
  await tabs.seeTriggerIsFocused('Billing')
})

test('keyboard navigation skips a disabled tab', async () => {
  const tabs = new TabsModel({ element: mount(DisabledTab) })
  await waitFor(() => expect(tab('Password')).toBeDisabled())
  await tabs.pressKey('Tab')

  await tabs.pressKey('ArrowRight')

  await tabs.seeTriggerIsFocused('Billing')
  await tabs.dontSeeTriggerIsSelected('Password')
})

test('manual activation moves focus with arrows and selects on Enter', async () => {
  const tabs = new TabsModel({ element: mount(ManualActivation) })
  await tabs.seeTriggerIsSelected('Account')
  await tabs.pressKey('Tab')

  await tabs.pressKey('ArrowRight')

  await tabs.seeTriggerIsFocused('Password')
  await tabs.seeTriggerIsSelected('Account')

  await tabs.pressKey('Enter')

  await tabs.seeTriggerIsSelected('Password')
})

test('a controlled tabs element reports the selection through valuechange', async () => {
  const tabs = new TabsModel({ element: mount(Controlled) })
  const root = document.querySelector('ark-tabs')!
  await tabs.seeTriggerIsSelected('Account')

  await tabs.clickTrigger('Billing')

  await waitFor(() => expect(document.querySelector('output')).toHaveTextContent('value: billing'))
  await tabs.seeTriggerIsSelected('Billing')

  root.setAttribute('value', 'password')

  await tabs.seeTriggerIsSelected('Password')
  await tabs.seeContent('Password')
})

test('unmount-on-exit keeps only the selected content in the DOM', async () => {
  const tabs = new TabsModel({ element: mount(LazyMount) })
  await tabs.seeContent('Account')
  expect(screen.queryByText(password)).not.toBeInTheDocument()

  await tabs.clickTrigger('Password')

  await tabs.seeContent('Password')
  await waitFor(() => expect(screen.queryByText(account)).not.toBeInTheDocument())
})

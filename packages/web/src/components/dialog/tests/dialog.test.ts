import { screen, waitFor } from '@testing-library/dom'
import { DialogModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Portal } from '../examples/portal.js'
import { mount } from '../../../test-utils.js'

test('Escape closes the dialog and focus returns to the trigger', async () => {
  const dialog = new DialogModel({ element: mount(Basic) })
  await dialog.clickTrigger()
  await dialog.seeContent()

  await dialog.pressKey('Escape')

  await dialog.dontSeeContent()
  await dialog.seeTriggerIsFocused()
})

test('a dialog rendered in a portal opens, keeps Tab inside and closes', async () => {
  const dialog = new DialogModel({ element: mount(Portal) })
  expect(document.querySelectorAll('.portal ark-dialog-content')).toHaveLength(1)

  await dialog.clickTrigger()

  await dialog.seeContent()
  expect(screen.getByRole('dialog')).toHaveAccessibleName('Portalled Dialog')

  screen.getByRole('button', { name: 'Confirm' }).focus()
  for (let i = 0; i < 3; i++) {
    await dialog.pressKey('Tab')
    await dialog.seeFocusInside()
  }

  await dialog.pressKey('Escape')

  await dialog.dontSeeContent()
  await dialog.seeTriggerIsFocused()
})

test('a disabled trigger does not open the dialog', async () => {
  const root = mount(Basic)
  root.querySelector('ark-dialog-trigger')!.setAttribute('disabled', '')
  const trigger = root.querySelector('button')!
  await waitFor(() => expect(trigger).toBeDisabled())

  trigger.click()
  expect(root.querySelector('ark-dialog')!.open).toBe(false)
})

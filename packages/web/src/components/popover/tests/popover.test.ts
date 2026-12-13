import { waitFor } from '@testing-library/dom'
import { PopoverModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as TextSelection } from '../examples/text-selection.js'
import { mount } from '../../../test-utils.js'

test('selecting text in the paragraph opens the toolbar', async () => {
  mount(TextSelection)
  const popover = document.querySelector('ark-popover')!
  await popover.ready

  document.getSelection()!.selectAllChildren(document.querySelector('p')!)
  document.dispatchEvent(new PointerEvent('pointerup'))

  await waitFor(() => expect(popover.open).toBe(true))

  document.getSelection()!.removeAllRanges()
  document.dispatchEvent(new Event('selectionchange'))

  await waitFor(() => expect(popover.open).toBe(false))
})

test('Escape closes the popover and focus returns to the trigger', async () => {
  const popover = new PopoverModel({ element: mount(Basic), interactionType: 'keyboard' })

  await popover.clickTrigger()
  await popover.seeContent()

  await popover.pressKey('Escape')
  await popover.dontSeeContent()
  await popover.seeTriggerIsFocused()
})

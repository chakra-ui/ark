import { TooltipModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as FollowCursor } from '../examples/follow-cursor.js'
import { mount } from '../../../test-utils.js'

afterEach(() => {
  document.body.innerHTML = ''
})

test('the follow cursor tooltip opens on hover', async () => {
  const model = new TooltipModel({ element: mount(FollowCursor) })
  const tooltip = document.querySelector('ark-tooltip')!
  await tooltip.ready

  await model.hoverTrigger()

  await model.seeContent()
  expect(tooltip.open).toBe(true)
})

test('Escape closes the tooltip', async () => {
  const model = new TooltipModel({ element: mount(Basic) })
  await document.querySelector('ark-tooltip')!.ready

  await model.hoverTrigger()
  await model.seeContent()

  await model.pressKey('Escape')
  await model.dontSeeContent()
})

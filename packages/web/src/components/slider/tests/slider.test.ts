import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { SliderModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Range } from '../examples/range.js'
import { mount as WithNumberInput } from '../examples/with-number-input.js'
import { mount as WithTooltip } from '../examples/with-tooltip.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

test('arrow keys, Home and End move the thumb', async () => {
  const slider = new SliderModel({ element: mount(Basic) })
  await slider.seeThumbValue(0, 40)

  await slider.focusThumb()
  await slider.pressKey('ArrowRight')
  await slider.seeThumbValue(0, 41)

  await slider.pressKey('ArrowLeft', 2)
  await slider.seeThumbValue(0, 39)

  await slider.pressKey('Home')
  await slider.seeThumbValue(0, 0)

  await slider.pressKey('End')
  await slider.seeThumbValue(0, 100)
  await slider.seeValueText('100')
  await slider.seeThumbIsFocused()
})

test('a range thumb stops at the other thumb', async () => {
  const slider = new SliderModel({ element: mount(Range) })
  await slider.seeThumbValue(0, 30)
  await slider.seeThumbValue(1, 60)

  await slider.focusThumb(0)
  await slider.pressKey('End')
  await slider.seeThumbValue(0, 60)

  await slider.focusThumb(1)
  await slider.pressKey('Home')
  await slider.seeThumbValue(1, 60)
})

test('the number inputs and the range slider stay in sync', async () => {
  const root = mount(WithNumberInput)
  const [min, max] = root.querySelectorAll('ark-number-input input')
  const slider = document.querySelector('ark-slider')!
  await slider.ready
  const model = new SliderModel({ element: slider })
  await screen.findByRole('slider', { name: 'Maximum price' })

  await model.focusThumb(1)
  await model.pressKey('ArrowRight')
  await model.seeThumbValue(1, 610)

  await waitFor(() => expect(max).toHaveValue('610'))

  await user.clear(min)
  await user.type(min, '300')
  await user.tab()

  await waitFor(() => expect(slider.value).toEqual([300, 610]))
  await model.seeThumbValue(0, 300)
})

test('the thumb tooltip shows the current value', async () => {
  const root = mount(WithTooltip)
  const tooltip = document.querySelector('ark-tooltip')!
  await tooltip.ready
  const slider = new SliderModel({ element: root.querySelector('ark-slider')! })
  const thumb = await screen.findByRole('slider')

  await user.hover(thumb)
  await waitFor(() => expect(tooltip.open).toBe(true))

  await slider.focusThumb()
  await slider.pressKey('ArrowRight')
  await slider.seeThumbValue(0, 41)

  await waitFor(() => expect(document.querySelector('ark-tooltip-content')).toHaveTextContent('41'))
})

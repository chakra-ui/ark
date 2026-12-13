import { screen, waitFor } from '@testing-library/dom'
import { ToggleGroupModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as Controlled } from '../examples/controlled.js'
import { mount as Multiple } from '../examples/multiple.js'
import { mount } from '../../../test-utils.js'

const item = (value: string) =>
  document.querySelector<HTMLButtonElement>(`ark-toggle-group-item[value=${value}] button`)!

const group = () => document.querySelector('ark-toggle-group')!

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

// The examples' icon buttons have no accessible name; name them by value so the model can find them
const start = (example: (root: HTMLElement) => void, attributes: Record<string, string> = {}) => {
  const root = mount((container) => {
    example(container)
    for (const button of container.querySelectorAll('ark-toggle-group-item')) {
      button.querySelector('button')!.setAttribute('aria-label', button.getAttribute('value')!)
    }
    const el = container.querySelector('ark-toggle-group')!
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  })
  return new ToggleGroupModel({ element: root })
}

test('the default value starts pressed inside a group', async () => {
  const toggleGroup = start(Basic)

  await toggleGroup.seeItemIsPressed('left')
  expect(screen.getByRole('group')).toBe(group())
  expect(group()).toHaveAttribute('data-orientation', 'horizontal')
  for (const value of ['center', 'right', 'justify']) await toggleGroup.dontSeeItemIsPressed(value)
})

test('a single group presses the clicked item, releases the previous one and deselects on a second click', async () => {
  const toggleGroup = start(Basic)
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.clickItem('center')

  await toggleGroup.seeItemIsPressed('center')
  await toggleGroup.dontSeeItemIsPressed('left')

  await toggleGroup.clickItem('center')

  await toggleGroup.dontSeeItemIsPressed('center')
  expect(group()).toHaveProperty('value', [])
})

test('deselectable false keeps the last pressed item pressed', async () => {
  const toggleGroup = start(Basic, { deselectable: 'false' })
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.clickItem('left')
  await settle()

  await toggleGroup.seeItemIsPressed('left')
})

test('a multiple group toggles each item on its own and reports every pressed value', async () => {
  const toggleGroup = start(Multiple)
  const changed = vi.fn()
  group().addEventListener('valuechange', (event) => changed((event as CustomEvent).detail.value))
  await toggleGroup.seeItemIsPressed('bold')
  expect(group()).toHaveAttribute('data-multiple', '')

  await toggleGroup.clickItem('italic')

  await waitFor(() => expect(changed).toHaveBeenLastCalledWith(['bold', 'italic']))
  await toggleGroup.seeItemIsPressed('bold')
  await toggleGroup.seeItemIsPressed('italic')

  await toggleGroup.clickItem('bold')

  await waitFor(() => expect(changed).toHaveBeenLastCalledWith(['italic']))
  await toggleGroup.dontSeeItemIsPressed('bold')
})

test('Tab focuses the pressed item and arrow keys, Home and End move focus with wrapping', async () => {
  const toggleGroup = start(Basic)
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.pressKey('Tab')
  await toggleGroup.seeItemIsFocused('left')

  await toggleGroup.pressKey('ArrowRight')
  await toggleGroup.seeItemIsFocused('center')
  expect(item('center')).toHaveAttribute('tabindex', '0')
  expect(item('left')).toHaveAttribute('tabindex', '-1')
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.pressKey('End')
  await toggleGroup.seeItemIsFocused('justify')

  await toggleGroup.pressKey('ArrowRight')
  await toggleGroup.seeItemIsFocused('left')

  await toggleGroup.pressKey('ArrowLeft')
  await toggleGroup.seeItemIsFocused('justify')

  await toggleGroup.pressKey('Home')
  await toggleGroup.seeItemIsFocused('left')
})

test('Enter toggles the focused item', async () => {
  const toggleGroup = start(Basic)
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.clickItem('right', { interactionType: 'keyboard' })

  await toggleGroup.seeItemIsFocused('right')
  await toggleGroup.seeItemIsPressed('right')
  await toggleGroup.dontSeeItemIsPressed('left')
})

test('focus stops at the last item when loop-focus is false', async () => {
  const toggleGroup = start(Basic, { 'loop-focus': 'false' })
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.clickItem('justify')
  await toggleGroup.seeItemIsFocused('justify')

  await toggleGroup.pressKey('ArrowRight')
  await settle()

  await toggleGroup.seeItemIsFocused('justify')
})

test('arrow keys follow the reading direction in rtl', async () => {
  const toggleGroup = start((root) => {
    root.dir = 'rtl'
    Basic(root)
  })
  await toggleGroup.seeItemIsPressed('left')
  await toggleGroup.pressKey('Tab')
  await toggleGroup.seeItemIsFocused('left')

  await toggleGroup.pressKey('ArrowLeft')

  await toggleGroup.seeItemIsFocused('center')
})

test('vertical orientation moves focus with the up and down arrows', async () => {
  const toggleGroup = start(Basic, { orientation: 'vertical' })
  await waitFor(() => expect(item('left')).toHaveAttribute('data-orientation', 'vertical'))
  await toggleGroup.pressKey('Tab')
  await toggleGroup.seeItemIsFocused('left')

  await toggleGroup.pressKey('ArrowRight')
  await settle()
  await toggleGroup.seeItemIsFocused('left')

  await toggleGroup.pressKey('ArrowDown')
  await toggleGroup.seeItemIsFocused('center')
})

test('the disabled attribute set after mount disables every item', async () => {
  start(Basic)
  await waitFor(() => expect(item('left')).toBeEnabled())

  group().setAttribute('disabled', '')

  await waitFor(() => expect(group()).toHaveAttribute('data-disabled', ''))
  for (const value of ['left', 'center', 'right', 'justify']) expect(item(value)).toBeDisabled()
})

test('a controlled group reports clicks and follows its value attribute', async () => {
  const toggleGroup = start(Controlled)
  await toggleGroup.seeItemIsPressed('left')

  await toggleGroup.clickItem('right')

  await toggleGroup.seeItemIsPressed('right')
  await toggleGroup.dontSeeItemIsPressed('left')

  group().setAttribute('value', 'justify')

  await toggleGroup.seeItemIsPressed('justify')
  await toggleGroup.dontSeeItemIsPressed('right')
})

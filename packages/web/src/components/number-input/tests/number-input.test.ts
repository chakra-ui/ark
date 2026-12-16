import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { NumberInputModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as MinMax } from '../examples/min-max.js'
import { mount as MouseWheel } from '../examples/mouse-wheel.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const input = () => screen.getByRole('textbox')

const root = () => document.querySelector('ark-number-input')!

const increment = () => document.querySelector<HTMLButtonElement>('ark-number-input-increment-trigger button')!

const decrement = () => document.querySelector<HTMLButtonElement>('ark-number-input-decrement-trigger button')!

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

const start = (example: (root: HTMLElement) => void, attributes: Record<string, string>) =>
  mount((container) => {
    example(container)
    const el = container.querySelector('ark-number-input')!
    for (const [name, value] of Object.entries(attributes)) el.setAttribute(name, value)
  })

test('the increment and decrement buttons step the value', async () => {
  const numberInput = new NumberInputModel({ element: start(Basic, { 'default-value': '0', step: '5' }) })
  await numberInput.seeInputValue('0')

  increment().click()
  await numberInput.seeInputValue('5')

  increment().click()
  await numberInput.seeInputValue('10')

  decrement().click()
  await numberInput.seeInputValue('5')
})

test('arrow keys step the value, Shift uses the large step and Alt the small step', async () => {
  const numberInput = new NumberInputModel({ element: start(Basic, { 'default-value': '0' }) })
  await numberInput.focusInput()

  await numberInput.pressKey('ArrowUp')
  await numberInput.seeInputValue('1')

  await user.keyboard('{Shift>}{ArrowUp}{/Shift}')
  await numberInput.seeInputValue('11')

  await user.keyboard('{Alt>}{ArrowDown}{/Alt}')
  await numberInput.seeInputValue('10.9')

  await numberInput.pressKey('ArrowDown')
  await numberInput.seeInputValue('9.9')
})

test('large-step and small-step attributes override the defaults', async () => {
  const numberInput = new NumberInputModel({
    element: start(Basic, { 'default-value': '0', 'large-step': '50', 'small-step': '0.5' }),
  })
  await numberInput.focusInput()

  await user.keyboard('{Shift>}{ArrowUp}{/Shift}')
  await numberInput.seeInputValue('50')

  await user.keyboard('{Alt>}{ArrowUp}{/Alt}')
  await numberInput.seeInputValue('50.5')
})

test('an out-of-range value is clamped on blur and the increment stops at max', async () => {
  const numberInput = new NumberInputModel({ element: mount(MinMax) })
  await numberInput.focusInput()
  await numberInput.typeInInput('42')

  await numberInput.blurInput()

  await numberInput.seeInputValue('10')
  await numberInput.seeIncrementTriggerIsDisabled()
  await numberInput.dontSeeDecrementTriggerIsDisabled()
})

test('allow-out-of-range keeps a value past max and marks the input invalid', async () => {
  const numberInput = new NumberInputModel({ element: start(MinMax, { 'allow-out-of-range': '' }) })
  await numberInput.focusInput()
  await numberInput.typeInInput('42')

  await numberInput.blurInput()

  await numberInput.seeInputValue('42')
  await numberInput.seeInputIsInvalid()
})

test('the mouse wheel changes the value only while the input is focused', async () => {
  const numberInput = new NumberInputModel({ element: start(MouseWheel, { 'default-value': '0' }) })
  await numberInput.seeInputValue('0')

  await numberInput.wheelInput({ deltaY: -1 })
  await settle()
  expect(input()).toHaveValue('0')

  await numberInput.focusInput()
  await numberInput.wheelInput({ deltaY: -1 })

  await numberInput.seeInputValue('1')
})

test('required, readonly and disabled attributes reach the input', async () => {
  const numberInput = new NumberInputModel({ element: mount(Basic) })
  root().setAttribute('required', '')
  await waitFor(() => expect(input()).toBeRequired())

  root().setAttribute('readonly', '')
  await numberInput.seeInputIsReadOnly()

  root().removeAttribute('readonly')
  root().setAttribute('disabled', '')

  await numberInput.seeInputIsDisabled()
  await numberInput.seeIncrementTriggerIsDisabled()
})

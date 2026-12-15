import { screen, waitFor } from '@testing-library/dom'
import userEvent from '@testing-library/user-event'
import { PinInputModel } from '@zag-js/testing/vitest'

import { mount as Basic } from '../examples/basic.js'
import { mount as CustomPlaceholder } from '../examples/custom-placeholder.js'
import { mount as Mask } from '../examples/mask.js'
import { mount as NormalizeValue } from '../examples/normalize-value.js'
import { mount as OtpMode } from '../examples/otp-mode.js'
import { mount as VerifyOnComplete } from '../examples/verify-on-complete.js'
import { mount } from '../../../test-utils.js'

const user = userEvent.setup()

const inputs = () => Array.from(document.querySelectorAll<HTMLInputElement>('ark-pin-input-input input'))

const pin = (index: number, count = 3) => screen.getByLabelText(`pin code ${index} of ${count}`)

const root = () => document.querySelector('ark-pin-input')!

const hiddenInput = () => document.querySelector<HTMLInputElement>('ark-pin-input-hidden-input input')!

const values = () => inputs().map((input) => input.value)

const settle = () => new Promise((resolve) => setTimeout(resolve, 50))

test('each input is labelled by its position inside a group named by the label', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })

  await waitFor(() => expect(pin(1)).toBe(inputs()[0]))
  expect(pin(3)).toBe(inputs()[2])
  await pinInput.seeControlLabel('Label')
  expect(screen.getByRole('group', { name: 'Label' })).toBe(document.querySelector('ark-pin-input-control'))
  await pinInput.seeInputMode(0, 'numeric')
})

test('typing fills each input, moves focus forward and reports completion', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  const completed = vi.fn()
  root().addEventListener('valuecomplete', (event) => completed((event as CustomEvent).detail))

  await pinInput.clickInput(0)
  await pinInput.type('1')
  await pinInput.seeInputIsFocused(1)

  await pinInput.type('2')
  await pinInput.type('3')

  await pinInput.seeValue(['1', '2', '3'])
  await waitFor(() =>
    expect(completed).toHaveBeenCalledWith(expect.objectContaining({ value: ['1', '2', '3'], valueAsString: '123' })),
  )
  await pinInput.seeIsComplete()
  expect(hiddenInput()).toHaveValue('123')
})

test('a character the type does not allow is rejected and reported', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  const invalid = vi.fn()
  root().addEventListener('valueinvalid', (event) => invalid((event as CustomEvent).detail.value))

  await pinInput.clickInput(0)
  await user.keyboard('a')

  await waitFor(() => expect(invalid).toHaveBeenCalledWith('a'))
  await pinInput.seeInputValue(0, '')
  await pinInput.seeInputIsFocused(0)
})

test('Backspace on an empty input clears the previous one and moves focus back', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  await pinInput.clickInput(0)
  await pinInput.type('1')
  await pinInput.type('2')
  await pinInput.seeInputIsFocused(2)

  await pinInput.pressKey('Backspace')

  await pinInput.seeInputIsFocused(1)
  await pinInput.seeValue(['1', '', ''])
})

test('pasting a code fills every input', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  await pinInput.clickInput(0)

  await user.paste('987')

  await pinInput.seeValue(['9', '8', '7'])
  await pinInput.seeIsComplete()
})

test('filling the first input with a code fills every input', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })

  await pinInput.fillInput(0, '987')

  await pinInput.seeValue(['9', '8', '7'])
  await pinInput.seeIsComplete()
})

test('otp sets one-time-code autocomplete on the first input only', async () => {
  const pinInput = new PinInputModel({ element: mount(OtpMode) })

  await pinInput.seeInputAutocomplete(0, 'one-time-code')
  await pinInput.seeInputAutocomplete(1, 'off')
  await pinInput.seeInputAutocomplete(2, 'off')
})

test('mask renders password inputs', async () => {
  await new PinInputModel({ element: mount(Mask) }).seeIsMasked()
})

test('a custom placeholder set on each input stays when the input is focused', async () => {
  const pinInput = new PinInputModel({ element: mount(CustomPlaceholder) })
  await waitFor(() => expect(pin(1)).toHaveAttribute('placeholder', '*'))

  await pinInput.clickInput(0)

  await pinInput.seeInputIsFocused(0)
  expect(pin(1)).toHaveAttribute('placeholder', '*')
  expect(pin(2)).toHaveAttribute('placeholder', '*')
})

test('normalizeValue transforms what the user types', async () => {
  const pinInput = new PinInputModel({ element: mount(NormalizeValue) })
  await pinInput.clickInput(0)

  await pinInput.type('a')
  await pinInput.type('1')
  await pinInput.type('b')

  await pinInput.seeValue(['A', '1', 'B'])
})

test('verify-on-complete marks a wrong code invalid and accepts the right one', async () => {
  const pinInput = new PinInputModel({ element: mount(VerifyOnComplete) })
  await pinInput.clickInput(0)

  for (const key of '1235') await pinInput.type(key)

  await waitFor(() => expect(screen.getByText('Invalid code')).toBeVisible())
  expect(root()).toHaveAttribute('data-invalid', '')
  expect(pin(4, 4)).toHaveAttribute('aria-invalid', 'true')

  await pinInput.pressKey('Backspace')

  await pinInput.seeInputIsFocused(2)
  await pinInput.seeInputValue(3, '')
  expect(screen.getByText('Invalid code')).not.toBeVisible()

  await pinInput.clickInput(3)
  await pinInput.type('4')

  await waitFor(() => expect(screen.getByText('Code verified')).toBeVisible())
  expect(root()).not.toHaveAttribute('data-invalid')
})

test('clicking the label focuses the first input', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  await waitFor(() => expect(inputs()).toHaveLength(3))

  await user.click(screen.getByText('Label'))

  await pinInput.seeInputIsFocused(0)
})

test('the value attribute set after mount fills the inputs', async () => {
  const pinInput = new PinInputModel({ element: mount(Basic) })
  await waitFor(() => expect(inputs()).toHaveLength(3))

  root().setAttribute('value', '4,5,6')

  await pinInput.seeValue(['4', '5', '6'])
  expect(hiddenInput()).toHaveValue('456')
})

test('readonly keeps the value on Backspace and disabled disables every input', async () => {
  const pinInput = new PinInputModel({
    element: mount((container) => {
      Basic(container)
      container.querySelector('ark-pin-input')!.setAttribute('default-value', '1,2,3')
    }),
  })
  await pinInput.seeValue(['1', '2', '3'])

  root().setAttribute('readonly', '')
  await waitFor(() => expect(pin(3)).toHaveAttribute('readonly'))
  await pinInput.clickInput(2)
  await pinInput.pressKey('Backspace')
  await settle()
  expect(values()).toEqual(['1', '2', '3'])

  root().removeAttribute('readonly')
  root().setAttribute('disabled', '')

  await waitFor(() => expect(root()).toHaveAttribute('data-disabled', ''))
  await pinInput.seeIsDisabled()
  expect(hiddenInput()).toBeDisabled()
})

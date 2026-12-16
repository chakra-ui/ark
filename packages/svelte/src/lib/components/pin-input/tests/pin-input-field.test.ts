import { render, screen, waitFor } from '@testing-library/svelte'
import { PinInputModel } from '@zag-js/testing/vitest'
import { describe, expect, it } from 'vitest'
import Basic from '../examples/basic.svelte'
import ComponentUnderTest from './pin-input-field.test.svelte'

describe('PinInput', () => {
  it('should move focus to the next input when typing and back on Backspace', async () => {
    const { container } = render(Basic)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.focusInput(0)
    await pinInput.type('1')
    await pinInput.seeInputIsFocused(1)
    await pinInput.type('2')
    await pinInput.seeInputIsFocused(2)

    await pinInput.pressKey('Backspace')
    await pinInput.seeInputIsFocused(1)
    await pinInput.seeValue(['1', '', ''])
  })

  it('should fill every input when a code is pasted', async () => {
    const { container } = render(Basic)
    const pinInput = new PinInputModel({ element: container })

    await pinInput.fillInput(0, '123')

    await pinInput.seeValue(['1', '2', '3'])
    await pinInput.seeIsComplete()
  })
})

describe('PinInput / Field', () => {
  it('should describe the group with the helper and error text', async () => {
    render(ComponentUnderTest)
    await waitFor(async () =>
      expect(await screen.findByRole('group', { name: 'Label' })).toHaveAccessibleDescription(
        'Additional Info Error Info',
      ),
    )
  })
})
